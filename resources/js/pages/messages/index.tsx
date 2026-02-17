import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import { ScrollArea } from '../../components/ui/scroll-area';
import { Send, Search } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import MainLayout from '../../layouts/main-layout';
import {
    subscribeToConversations,
    subscribeToMessages,
    getOrCreateConversation,
    sendMessage,
    markMessagesAsRead,
    type Conversation,
    type Message,
} from '../../lib/firestore-messages';
import { format } from 'date-fns';

interface User {
    id: number;
    name: string;
    profile_image?: string;
    profession?: string;
    society: string;
}

interface MessagesProps {
    auth: {
        user: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        };
    };
    users: User[];
}

export default function Messages({ auth, users }: MessagesProps) {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const selectedUser = selectedConversation
        ? users.find((u) =>
              conversations
                  .find((c) => c.id === selectedConversation)
                  ?.participants.includes(u.id)
          )
        : null;

    // Subscribe to conversations
    useEffect(() => {
        const unsubscribe = subscribeToConversations(auth.user.id, setConversations);
        return () => unsubscribe();
    }, [auth.user.id]);

    // Subscribe to messages when conversation is selected
    useEffect(() => {
        if (!selectedConversation) {
            setMessages([]);
            return;
        }

        const unsubscribe = subscribeToMessages(selectedConversation, setMessages);

        // Mark messages as read
        markMessagesAsRead(selectedConversation, auth.user.id);

        return () => unsubscribe();
    }, [selectedConversation, auth.user.id]);

    // Scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedConversation || !selectedUser) return;

        await sendMessage(selectedConversation, auth.user.id, selectedUser.id, newMessage.trim());
        setNewMessage('');
    };

    const handleSelectUser = async (user: User) => {
        const conversationId = await getOrCreateConversation(auth.user.id, user.id);
        setSelectedConversation(conversationId);
    };

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getConversationUser = (conv: Conversation) => {
        const otherUserId = conv.participants.find((id) => id !== auth.user.id);
        return users.find((u) => u.id === otherUserId);
    };

    return (
        <MainLayout user={auth.user} title="Messages">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    <h1 className="text-4xl font-bold mb-6">Messages</h1>

                    <Card className="h-[calc(100vh-200px)]">
                        <div className="grid grid-cols-12 h-full">
                            {/* Conversations List */}
                            <div className="col-span-4 border-r">
                                <div className="p-4 border-b">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="Search members..."
                                            className="pl-10"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <ScrollArea className="h-[calc(100%-73px)]">
                                    {/* Existing Conversations */}
                                    {conversations.length > 0 && (
                                        <div className="border-b">
                                            <p className="text-xs font-semibold text-muted-foreground p-4 pb-2">
                                                RECENT
                                            </p>
                                            {conversations.map((conv) => {
                                                const user = getConversationUser(conv);
                                                if (!user) return null;

                                                const isSelected = selectedConversation === conv.id;
                                                return (
                                                    <button
                                                        key={conv.id}
                                                        onClick={() => setSelectedConversation(conv.id)}
                                                        className={`w-full p-4 flex items-center gap-3 hover:bg-muted transition-colors ${
                                                            isSelected ? 'bg-muted' : ''
                                                        }`}
                                                    >
                                                        <Avatar>
                                                            {user.profile_image && (
                                                                <AvatarImage src={user.profile_image} />
                                                            )}
                                                            <AvatarFallback>
                                                                {user.name
                                                                    .split(' ')
                                                                    .map((n) => n[0])
                                                                    .join('')}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <div className="flex-1 text-left">
                                                            <p className="font-medium">{user.name}</p>
                                                            <p className="text-sm text-muted-foreground truncate">
                                                                {conv.last_message || 'No messages yet'}
                                                            </p>
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}

                                    {/* All Members */}
                                    <div>
                                        <p className="text-xs font-semibold text-muted-foreground p-4 pb-2">
                                            ALL MEMBERS
                                        </p>
                                        {filteredUsers.map((user) => (
                                            <button
                                                key={user.id}
                                                onClick={() => handleSelectUser(user)}
                                                className="w-full p-4 flex items-center gap-3 hover:bg-muted transition-colors"
                                            >
                                                <Avatar>
                                                    {user.profile_image && (
                                                        <AvatarImage src={user.profile_image} />
                                                    )}
                                                    <AvatarFallback>
                                                        {user.name
                                                            .split(' ')
                                                            .map((n) => n[0])
                                                            .join('')}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="flex-1 text-left">
                                                    <p className="font-medium">{user.name}</p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {user.profession || user.society}
                                                    </p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </ScrollArea>
                            </div>

                            {/* Messages Area */}
                            <div className="col-span-8 flex flex-col">
                                {selectedConversation && selectedUser ? (
                                    <>
                                        {/* Header */}
                                        <div className="p-4 border-b flex items-center gap-3">
                                            <Avatar>
                                                {selectedUser.profile_image && (
                                                    <AvatarImage src={selectedUser.profile_image} />
                                                )}
                                                <AvatarFallback>
                                                    {selectedUser.name
                                                        .split(' ')
                                                        .map((n) => n[0])
                                                        .join('')}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium">{selectedUser.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {selectedUser.profession || selectedUser.society}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Messages */}
                                        <ScrollArea className="flex-1 p-4">
                                            <div className="space-y-4">
                                                {messages.map((message) => {
                                                    const isOwn = message.sender_id === auth.user.id;
                                                    return (
                                                        <div
                                                            key={message.id}
                                                            className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                                                        >
                                                            <div
                                                                className={`max-w-[70%] rounded-lg p-3 ${
                                                                    isOwn
                                                                        ? 'bg-primary text-primary-foreground'
                                                                        : 'bg-muted'
                                                                }`}
                                                            >
                                                                <p className="whitespace-pre-wrap">
                                                                    {message.content}
                                                                </p>
                                                                <p
                                                                    className={`text-xs mt-1 ${
                                                                        isOwn
                                                                            ? 'text-primary-foreground/70'
                                                                            : 'text-muted-foreground'
                                                                    }`}
                                                                >
                                                                    {message.created_at &&
                                                                        format(
                                                                            message.created_at.toDate(),
                                                                            'p'
                                                                        )}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                                <div ref={messagesEndRef} />
                                            </div>
                                        </ScrollArea>

                                        {/* Message Input */}
                                        <form onSubmit={handleSendMessage} className="p-4 border-t">
                                            <div className="flex gap-2">
                                                <Input
                                                    value={newMessage}
                                                    onChange={(e) => setNewMessage(e.target.value)}
                                                    placeholder="Type a message..."
                                                    className="flex-1"
                                                />
                                                <Button type="submit" size="icon">
                                                    <Send className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </form>
                                    </>
                                ) : (
                                    <div className="flex items-center justify-center h-full">
                                        <p className="text-muted-foreground">
                                            Select a member to start messaging
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </MainLayout>
    );
}
