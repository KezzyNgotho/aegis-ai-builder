export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  messages: ChatMessage[];
  projectName?: string;
  createdAt: number;
  updatedAt: number;
}

export class ChatStorage {
  private sessions: Map<string, ChatSession> = new Map();

  createSession(projectName?: string): string {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const session: ChatSession = {
      id: sessionId,
      messages: [],
      projectName,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    this.sessions.set(sessionId, session);
    return sessionId;
  }

  getSession(sessionId: string): ChatSession | undefined {
    return this.sessions.get(sessionId);
  }

  addMessage(sessionId: string, role: 'user' | 'assistant', content: string): void {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error(`Session ${sessionId} not found`);
    }

    session.messages.push({
      role,
      content,
      timestamp: Date.now()
    });
    session.updatedAt = Date.now();
  }

  getMessages(sessionId: string): ChatMessage[] {
    const session = this.sessions.get(sessionId);
    return session?.messages || [];
  }

  getConversationContext(sessionId: string, maxMessages: number = 10): string {
    const messages = this.getMessages(sessionId);
    const recentMessages = messages.slice(-maxMessages);
    
    return recentMessages
      .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
      .join('\n\n');
  }

  getAllSessions(): ChatSession[] {
    return Array.from(this.sessions.values()).sort((a, b) => b.updatedAt - a.updatedAt);
  }

  deleteSession(sessionId: string): void {
    this.sessions.delete(sessionId);
  }
}

// Singleton instance
export const chatStorage = new ChatStorage();

