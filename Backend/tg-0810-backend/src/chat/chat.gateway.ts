import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { ChatService, CreateMessageDto } from './chat.service';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:3000', 'https://tg-0810.netlify.app'],
    credentials: true,
  },
  namespace: '/chat',
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly chatService: ChatService,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  // Connexion d'un client
  async handleConnection(client: Socket) {
    try {
      // Extraire le token JWT des headers ou query params
      const token = client.handshake.auth?.token || client.handshake.query?.token;
      
      if (!token) {
        client.emit('error', { message: 'Token JWT requis' });
        client.disconnect();
        return;
      }

      // Vérifier et décoder le token
      const payload = this.jwtService.verify(token);
      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
        select: { id: true, name: true, role: true, email: true },
      });

      if (!user) {
        client.emit('error', { message: 'Utilisateur non trouvé' });
        client.disconnect();
        return;
      }

      // Ajouter l'utilisateur aux utilisateurs connectés
      this.chatService.addConnectedUser(client.id, user.id, user.name, user.role);

      // Notifier les autres utilisateurs
      client.broadcast.emit('userConnected', {
        userId: user.id,
        name: user.name,
        role: user.role,
      });

      // Envoyer la liste des utilisateurs connectés au nouveau client
      client.emit('connectedUsers', this.chatService.getConnectedUsers());

      // Envoyer les salles disponibles
      const availableRooms = this.chatService.getAvailableRooms(user.id, user.role);
      client.emit('availableRooms', availableRooms);

      console.log(`Utilisateur ${user.name} (${user.role}) connecté au chat`);
    } catch (error) {
      client.emit('error', { message: 'Erreur d\'authentification' });
      client.disconnect();
    }
  }

  // Déconnexion d'un client
  handleDisconnect(client: Socket) {
    const user = this.chatService.getUserBySocketId(client.id);
    if (user) {
      this.chatService.removeConnectedUser(client.id);
      
      // Notifier les autres utilisateurs
      client.broadcast.emit('userDisconnected', {
        userId: user.userId,
        name: user.name,
      });

      console.log(`Utilisateur ${user.name} déconnecté du chat`);
    }
  }

  // Rejoindre une salle
  @SubscribeMessage('joinRoom')
  async handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { roomId: string },
  ) {
    const user = this.chatService.getUserBySocketId(client.id);
    if (!user) {
      client.emit('error', { message: 'Utilisateur non authentifié' });
      return;
    }

    const success = this.chatService.joinRoom(client.id, data.roomId);
    if (success) {
      client.join(data.roomId);
      
      // Notifier les autres participants de la salle
      client.to(data.roomId).emit('userJoinedRoom', {
        roomId: data.roomId,
        user: { userId: user.userId, name: user.name, role: user.role },
      });

      // Envoyer l'historique des messages de la salle
      const history = await this.chatService.getMessageHistory(data.roomId);
      client.emit('messageHistory', { roomId: data.roomId, messages: history });

      client.emit('joinedRoom', { roomId: data.roomId, success: true });
    } else {
      client.emit('error', { message: 'Impossible de rejoindre cette salle' });
    }
  }

  // Envoyer un message
  @SubscribeMessage('sendMessage')
  async handleSendMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { roomId: string; content: string },
  ) {
    const user = this.chatService.getUserBySocketId(client.id);
    if (!user) {
      client.emit('error', { message: 'Utilisateur non authentifié' });
      return;
    }

    // Vérifier que l'utilisateur est dans la salle
    const room = this.chatService.getRoom(data.roomId);
    if (!room || !room.participants.includes(user.userId)) {
      client.emit('error', { message: 'Vous n\'êtes pas dans cette salle' });
      return;
    }

    try {
      // Sauvegarder le message en base de données
      const message = await this.chatService.saveMessage({
        content: data.content,
        senderId: user.userId,
      });

      // Créer l'objet message à diffuser
      const messageToSend = {
        id: message.id,
        content: message.content,
        roomId: data.roomId,
        sender: {
          id: user.userId,
          name: user.name,
          role: user.role,
        },
        createdAt: message.createdAt,
      };

      // Diffuser le message à tous les participants de la salle
      this.server.to(data.roomId).emit('newMessage', messageToSend);

    } catch (error) {
      client.emit('error', { message: 'Erreur lors de l\'envoi du message' });
    }
  }

  // Obtenir les utilisateurs connectés
  @SubscribeMessage('getConnectedUsers')
  handleGetConnectedUsers(@ConnectedSocket() client: Socket) {
    const connectedUsers = this.chatService.getConnectedUsers();
    client.emit('connectedUsers', connectedUsers);
  }
}
