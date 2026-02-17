import { db } from '@/config/firebase';
import {
    collection,
    query,
    where,
    orderBy,
    onSnapshot,
    addDoc,
    updateDoc,
    doc,
    serverTimestamp,
    Timestamp,
    getDocs,
    or,
    and,
} from 'firebase/firestore';

export interface Message {
    id: string;
    conversation_id: string;
    sender_id: number;
    receiver_id: number;
    content: string;
    created_at: Timestamp;
    read: boolean;
}

export interface Conversation {
    id: string;
    participants: number[];
    last_message: string;
    last_message_at: Timestamp;
    last_sender_id: number;
}

/**
 * Listen to conversations for a user
 */
export function subscribeToConversations(
    userId: number,
    callback: (conversations: Conversation[]) => void
) {
    const q = query(
        collection(db, 'conversations'),
        where('participants', 'array-contains', userId),
        orderBy('last_message_at', 'desc')
    );

    return onSnapshot(q, (snapshot) => {
        const conversations = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as Conversation[];
        callback(conversations);
    });
}

/**
 * Listen to messages in a conversation
 */
export function subscribeToMessages(
    conversationId: string,
    callback: (messages: Message[]) => void
) {
    const q = query(
        collection(db, 'messages'),
        where('conversation_id', '==', conversationId),
        orderBy('created_at', 'asc')
    );

    return onSnapshot(q, (snapshot) => {
        const messages = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as Message[];
        callback(messages);
    });
}

/**
 * Get or create conversation between two users
 */
export async function getOrCreateConversation(
    userId1: number,
    userId2: number
): Promise<string> {
    // Check if conversation already exists
    const q = query(
        collection(db, 'conversations'),
        where('participants', 'array-contains', userId1)
    );

    const snapshot = await getDocs(q);
    const existingConv = snapshot.docs.find((doc) => {
        const participants = doc.data().participants as number[];
        return participants.includes(userId2);
    });

    if (existingConv) {
        return existingConv.id;
    }

    // Create new conversation
    const docRef = await addDoc(collection(db, 'conversations'), {
        participants: [userId1, userId2],
        last_message: '',
        last_message_at: serverTimestamp(),
        last_sender_id: userId1,
    });

    return docRef.id;
}

/**
 * Send a message
 */
export async function sendMessage(
    conversationId: string,
    senderId: number,
    receiverId: number,
    content: string
) {
    // Add message
    await addDoc(collection(db, 'messages'), {
        conversation_id: conversationId,
        sender_id: senderId,
        receiver_id: receiverId,
        content,
        created_at: serverTimestamp(),
        read: false,
    });

    // Update conversation last message
    const conversationRef = doc(db, 'conversations', conversationId);
    await updateDoc(conversationRef, {
        last_message: content,
        last_message_at: serverTimestamp(),
        last_sender_id: senderId,
    });
}

/**
 * Mark messages as read
 */
export async function markMessagesAsRead(conversationId: string, userId: number) {
    const q = query(
        collection(db, 'messages'),
        where('conversation_id', '==', conversationId),
        where('receiver_id', '==', userId),
        where('read', '==', false)
    );

    const snapshot = await getDocs(q);
    const updates = snapshot.docs.map((docSnapshot) =>
        updateDoc(doc(db, 'messages', docSnapshot.id), { read: true })
    );

    await Promise.all(updates);
}

/**
 * Get unread message count
 */
export async function getUnreadCount(userId: number): Promise<number> {
    const q = query(
        collection(db, 'messages'),
        where('receiver_id', '==', userId),
        where('read', '==', false)
    );

    const snapshot = await getDocs(q);
    return snapshot.size;
}
