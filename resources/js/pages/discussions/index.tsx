import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { MessageSquare, Plus } from 'lucide-react';
import { Link } from '@inertiajs/react';
import MainLayout from '../../layouts/main-layout';

interface Discussion {
    id: number;
    title: string;
    content: string;
    category: string;
    user: {
        id: number;
        name: string;
    };
    replies_count: number;
    created_at: string;
}

interface DiscussionsProps {
    auth?: {
        user?: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        } | null;
    };
    discussions: Discussion[];
    categories: string[];
}

export default function Discussions({ auth, discussions, categories }: DiscussionsProps) {
    return (
        <MainLayout user={auth?.user} title="Discussions">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-4xl">
                    <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">Community Discussions</h1>
                            <p className="text-muted-foreground text-lg">
                                Connect, share insights, and engage with fellow UMC members
                            </p>
                        </div>
                        {auth?.user && (
                            <Button asChild size="lg">
                                <Link href="/discussions/create">
                                    <Plus className="h-4 w-4 mr-2" />
                                    Start Discussion
                                </Link>
                            </Button>
                        )}
                    </div>

                    <div className="space-y-4">
                        {discussions.map((discussion) => (
                            <Card key={discussion.id} className="hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <Link href={`/discussions/${discussion.id}`}>
                                                <CardTitle className="text-xl hover:text-primary cursor-pointer">
                                                    {discussion.title}
                                                </CardTitle>
                                            </Link>
                                            <CardDescription className="mt-2 line-clamp-2">
                                                {discussion.content}
                                            </CardDescription>
                                        </div>
                                        <Badge variant="outline">{discussion.category}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarFallback className="text-xs">
                                                    {discussion.user.name
                                                        .split(' ')
                                                        .map((n) => n[0])
                                                        .join('')}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <Link
                                                    href={`/members/${discussion.user.id}`}
                                                    className="text-sm font-medium hover:underline"
                                                >
                                                    {discussion.user.name}
                                                </Link>
                                                <p className="text-xs text-muted-foreground">
                                                    {discussion.created_at}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 text-muted-foreground">
                                            <MessageSquare className="h-4 w-4" />
                                            <span className="text-sm">{discussion.replies_count}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                        {discussions.length === 0 && (
                            <Card>
                                <CardContent className="py-12 text-center">
                                    <p className="text-muted-foreground mb-4">No discussions yet</p>
                                    {auth?.user && (
                                        <Button asChild>
                                            <Link href="/discussions/create">Start the First Discussion</Link>
                                        </Button>
                                    )}
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
