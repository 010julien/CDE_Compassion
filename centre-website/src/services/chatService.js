// src/services/chatService.js
// Simple chat service using localStorage for persistence and BroadcastChannel for cross-tab updates

const STORAGE_PREFIX = 'chat_room_';
const CHANNEL_NAME = 'tg0810_chat_channel';

class ChatService {
  constructor() {
    this.channel = null;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        this.channel = new BroadcastChannel(CHANNEL_NAME);
      } catch (e) {
        this.channel = null;
      }
    }

    // Local event listeners map per roomId
    this.listeners = new Map();

    // Listen to broadcast channel messages
    if (this.channel) {
      this.channel.onmessage = (event) => {
        const { roomId, type, payload } = event.data || {};
        if (!roomId) return;
        const roomListeners = this.listeners.get(roomId) || [];
        roomListeners.forEach((cb) => cb({ type, payload }));
      };
    } else if (typeof window !== 'undefined') {
      // Fallback: storage event (cross-tab)
      window.addEventListener('storage', (e) => {
        if (!e.key || !e.key.startsWith(STORAGE_PREFIX)) return;
        const roomId = e.key.replace(STORAGE_PREFIX, '');
        const messages = this.getMessages(roomId);
        const roomListeners = this.listeners.get(roomId) || [];
        roomListeners.forEach((cb) => cb({ type: 'messages_updated', payload: { messages } }));
      });
    }
  }

  storageKey(roomId) {
    return `${STORAGE_PREFIX}${roomId}`;
  }

  getMessages(roomId) {
    try {
      const raw = localStorage.getItem(this.storageKey(roomId));
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
      return [];
    } catch (e) {
      return [];
    }
  }

  setMessages(roomId, messages) {
    try {
      localStorage.setItem(this.storageKey(roomId), JSON.stringify(messages));
      this._emit(roomId, { type: 'messages_updated', payload: { messages } });
    } catch (e) {
      // ignore
    }
  }

  sendMessage(roomId, message) {
    const now = new Date().toISOString();
    const msg = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      text: String(message.text || '').slice(0, 2000),
      user: message.user || { id: 'anon', name: 'Anonyme' },
      createdAt: now,
    };
    const messages = this.getMessages(roomId);
    const next = [...messages, msg];
    this.setMessages(roomId, next);
    this._emit(roomId, { type: 'message_new', payload: { message: msg } });
    return msg;
  }

  subscribe(roomId, callback) {
    const list = this.listeners.get(roomId) || [];
    list.push(callback);
    this.listeners.set(roomId, list);
    // initial push
    callback({ type: 'messages_updated', payload: { messages: this.getMessages(roomId) } });

    return () => {
      const current = this.listeners.get(roomId) || [];
      const idx = current.indexOf(callback);
      if (idx >= 0) current.splice(idx, 1);
      this.listeners.set(roomId, current);
    };
  }

  _emit(roomId, event) {
    // local listeners
    const roomListeners = this.listeners.get(roomId) || [];
    roomListeners.forEach((cb) => cb(event));
    // cross-tab
    if (this.channel) {
      try {
        this.channel.postMessage({ roomId, ...event });
      } catch (e) {
        // ignore
      }
    }
  }
}

const chatService = new ChatService();
export default chatService;
