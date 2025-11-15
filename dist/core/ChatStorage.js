"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatStorage = exports.ChatStorage = void 0;
class ChatStorage {
    constructor() {
        this.sessions = new Map();
    }
    createSession(projectName) {
        const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const session = {
            id: sessionId,
            messages: [],
            projectName,
            createdAt: Date.now(),
            updatedAt: Date.now()
        };
        this.sessions.set(sessionId, session);
        return sessionId;
    }
    getSession(sessionId) {
        return this.sessions.get(sessionId);
    }
    addMessage(sessionId, role, content) {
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
    getMessages(sessionId) {
        const session = this.sessions.get(sessionId);
        return session?.messages || [];
    }
    getConversationContext(sessionId, maxMessages = 10) {
        const messages = this.getMessages(sessionId);
        const recentMessages = messages.slice(-maxMessages);
        return recentMessages
            .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
            .join('\n\n');
    }
    getAllSessions() {
        return Array.from(this.sessions.values()).sort((a, b) => b.updatedAt - a.updatedAt);
    }
    deleteSession(sessionId) {
        this.sessions.delete(sessionId);
    }
}
exports.ChatStorage = ChatStorage;
// Singleton instance
exports.chatStorage = new ChatStorage();
