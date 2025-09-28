import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateMessageDto {
  content: string;
  senderId: number;
  recipientId?: number; // Pour les messages privés
  channelId?: string; // Pour les canaux (général, projets, etc.)
}

export interface ChatRoom {
  id: string;
  name: string;
  type: 'public' | 'private' | 'project';
  participants: number[];
  projectId?: number;
  centerId?: number;
}

@Injectable()
export class ChatService {
  private connectedUsers = new Map<string, { userId: number; socketId: string; name: string; role: string }>();
  private chatRooms = new Map<string, ChatRoom>();

  constructor(private prisma: PrismaService) {
    this.initializeDefaultRooms();
  }

  // Initialiser les salles par défaut
  private initializeDefaultRooms() {
    // Salon général
    this.chatRooms.set('general', {
      id: 'general',
      name: 'Salon Général',
      type: 'public',
      participants: [],
    });

    // Salon pour les administrateurs
    this.chatRooms.set('admin', {
      id: 'admin',
      name: 'Administration',
      type: 'private',
      participants: [],
    });

    // Salon pour les gestionnaires de centre
    this.chatRooms.set('managers', {
      id: 'managers',
      name: 'Gestionnaires de Centre',
      type: 'private',
      participants: [],
    });
  }

  // Ajouter un utilisateur connecté
  addConnectedUser(socketId: string, userId: number, name: string, role: string) {
    this.connectedUsers.set(socketId, { userId, socketId, name, role });
    
    // Ajouter automatiquement aux salles appropriées
    this.joinDefaultRooms(socketId, role);
  }

  // Supprimer un utilisateur connecté
  removeConnectedUser(socketId: string) {
    const user = this.connectedUsers.get(socketId);
    if (user) {
      // Retirer de toutes les salles
      this.chatRooms.forEach(room => {
        const index = room.participants.indexOf(user.userId);
        if (index > -1) {
          room.participants.splice(index, 1);
        }
      });
    }
    this.connectedUsers.delete(socketId);
  }

  // Rejoindre les salles par défaut selon le rôle
  private joinDefaultRooms(socketId: string, role: string) {
    const user = this.connectedUsers.get(socketId);
    if (!user) return;

    // Tous les utilisateurs rejoignent le salon général
    this.joinRoom(socketId, 'general');

    // Les admins rejoignent le salon admin
    if (role === 'ADMIN') {
      this.joinRoom(socketId, 'admin');
    }

    // Les gestionnaires rejoignent le salon managers
    if (role === 'CENTER_MANAGER' || role === 'ADMIN') {
      this.joinRoom(socketId, 'managers');
    }
  }

  // Rejoindre une salle
  joinRoom(socketId: string, roomId: string): boolean {
    const user = this.connectedUsers.get(socketId);
    const room = this.chatRooms.get(roomId);

    if (!user || !room) return false;

    // Vérifier les permissions
    if (!this.canJoinRoom(user, room)) return false;

    if (!room.participants.includes(user.userId)) {
      room.participants.push(user.userId);
    }

    return true;
  }

  // Quitter une salle
  leaveRoom(socketId: string, roomId: string): boolean {
    const user = this.connectedUsers.get(socketId);
    const room = this.chatRooms.get(roomId);

    if (!user || !room) return false;

    const index = room.participants.indexOf(user.userId);
    if (index > -1) {
      room.participants.splice(index, 1);
    }

    return true;
  }

  // Vérifier si un utilisateur peut rejoindre une salle
  private canJoinRoom(user: { userId: number; name: string; role: string }, room: ChatRoom): boolean {
    switch (room.type) {
      case 'public':
        return true;
      case 'private':
        if (room.id === 'admin') {
          return user.role === 'ADMIN';
        }
        if (room.id === 'managers') {
          return user.role === 'ADMIN' || user.role === 'CENTER_MANAGER';
        }
        return true;
      case 'project':
        // Ici on pourrait vérifier si l'utilisateur participe au projet
        return true;
      default:
        return false;
    }
  }

  // Sauvegarder un message en base de données
  async saveMessage(createMessageDto: CreateMessageDto) {
    const message = await this.prisma.message.create({
      data: {
        content: createMessageDto.content,
        senderId: createMessageDto.senderId,
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
      },
    });

    return message;
  }

  // Récupérer l'historique des messages
  async getMessageHistory(roomId: string, page = 1, limit = 50) {
    const skip = (page - 1) * limit;

    const messages = await this.prisma.message.findMany({
      skip,
      take: limit,
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return messages.reverse(); // Inverser pour avoir l'ordre chronologique
  }

  // Obtenir les utilisateurs connectés
  getConnectedUsers(): Array<{ userId: number; name: string; role: string }> {
    return Array.from(this.connectedUsers.values()).map(user => ({
      userId: user.userId,
      name: user.name,
      role: user.role,
    }));
  }

  // Obtenir les salles disponibles pour un utilisateur
  getAvailableRooms(userId: number, userRole: string): ChatRoom[] {
    const availableRooms: ChatRoom[] = [];

    this.chatRooms.forEach(room => {
      const mockUser = { userId, name: '', role: userRole };
      if (this.canJoinRoom(mockUser, room)) {
        availableRooms.push({
          ...room,
          participants: room.participants.length, // Retourner seulement le nombre
        } as any);
      }
    });

    return availableRooms;
  }

  // Créer une salle de projet
  async createProjectRoom(projectId: number, projectTitle: string) {
    const roomId = `project_${projectId}`;
    
    this.chatRooms.set(roomId, {
      id: roomId,
      name: `Projet: ${projectTitle}`,
      type: 'project',
      participants: [],
      projectId,
    });

    return this.chatRooms.get(roomId);
  }

  // Créer une salle de centre
  async createCenterRoom(centerId: number, centerName: string) {
    const roomId = `center_${centerId}`;
    
    this.chatRooms.set(roomId, {
      id: roomId,
      name: `Centre: ${centerName}`,
      type: 'private',
      participants: [],
      centerId,
    });

    return this.chatRooms.get(roomId);
  }

  // Obtenir les participants d'une salle
  getRoomParticipants(roomId: string): Array<{ userId: number; name: string; role: string }> {
    const room = this.chatRooms.get(roomId);
    if (!room) return [];

    const participants: Array<{ userId: number; name: string; role: string }> = [];
    
    this.connectedUsers.forEach(user => {
      if (room.participants.includes(user.userId)) {
        participants.push({
          userId: user.userId,
          name: user.name,
          role: user.role,
        });
      }
    });

    return participants;
  }

  // Obtenir une salle par ID
  getRoom(roomId: string): ChatRoom | undefined {
    return this.chatRooms.get(roomId);
  }

  // Obtenir l'utilisateur par socket ID
  getUserBySocketId(socketId: string) {
    return this.connectedUsers.get(socketId);
  }
}
