import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Textarea } from '../../components/ui/textarea';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import MainLayout from '../../layouts/main-layout';

interface Reply {
    id: number;
    content: string;
    user: {
        id: number;
        name: string;
    };
    created_at: string;
}

interface Discussion {
    id: number;
    title: string;
    content: string;
    category: string;
    user: {
        id: number;
        name: string;
    };
    created_at: string;
    replies: Reply[];
}

interface DiscussionShowProps {
    auth?: {
        user?: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        } | null;
    };
    discussion: Discussion;
}

export default function DiscussionShow({ auth, discussion }: DiscussionShowProps) {
    const { data, setData, post, processing, reset } = useForm({
        content: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(`/discussions/${discussion.id}/replies`, {
            onSuccess: () => reset(),
        });
    };

    return (
        <MainLayout user={auth?.user} title={discussion.title}>
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-4xl">
                    <div className="mb-6">
                        <Link href="/discussions" className="text-primary hover:underline mb-4 inline-block">
                            ← Back to Discussions
                        </Link>
                    </div>

                    {/* Main Discussion */}
                    <Card className="mb-6">
                        <CardHeader>
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <CardTitle className="text-3xl">{discussion.title}</CardTitle>
                                <Badge variant="outline">{discussion.category}</Badge>
                            </div>
                            <div className="flex items-center gap-3">
                                <Avatar className="h-10 w-10">
                                    <AvatarFallback>
                                        {discussion.user.name
                                            .split(' ')
                                            .map((n) => n[0])
                                            .join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <Link
                                        href={`/members/${discussion.user.id}`}
                                        className="font-medium hover:underline"
                                    >
                                        {discussion.user.name}
                                    </Link>
                                    <p className="text-sm text-muted-foreground">{discussion.created_at}</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground whitespace-pre-wrap">{discussion.content}</p>
                        </CardContent>
                    </Card>

                    {/* Replies Section */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold">
                            {discussion.replies.length}{' '}
                            {discussion.replies.length === 1 ? 'Reply' : 'Replies'}
                        </h2>

                        {discussion.replies.map((reply) => (
                            <Card key={reply.id}>
                                <CardContent className="pt-6">
                                    <div className="flex items-start gap-3 mb-4">
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback className="text-xs">
                                                {reply.user.name
                                                    .split(' ')
                                                    .map((n) => n[0])
                                                    .join('')}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <Link
                                                    href={`/members/${reply.user.id}`}
                                                    className="font-medium hover:underline"
                                                >
                                                    {reply.user.name}
                                                </Link>
                                                <span className="text-sm text-muted-foreground">
                                                    {reply.created_at}
                                                </span>
                                            </div>
                                            <p className="text-muted-foreground whitespace-pre-wrap">
                                                {reply.content}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                        {/* Reply Form */}
                        {auth?.user && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Add Your Reply</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={submit} className="space-y-4">
                                        <Textarea
                                            value={data.content}
                                            onChange={(e) => setData('content', e.target.value)}
                                            placeholder="Share your thoughts..."
                                            rows={4}
                                            required
                                        />
                                        <Button type="submit" disabled={processing}>
                                            {processing ? 'Posting...' : 'Post Reply'}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        )}

                        {!auth?.user && (
                            <Card>
                                <CardContent className="py-8 text-center">
                                    <p className="text-muted-foreground mb-4">
                                        Login to join the discussion
                                    </p>
                                    <Button asChild>
                                        <Link href="/login">Login</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
