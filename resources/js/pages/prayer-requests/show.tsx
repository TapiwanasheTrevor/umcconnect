import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Textarea } from '../../components/ui/textarea';
import { Heart, CheckCircle } from 'lucide-react';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import MainLayout from '../../layouts/main-layout';

interface Support {
    id: number;
    message: string;
    user: { id: number; name: string };
    created_at: string;
}

interface PrayerRequest {
    id: number;
    title: string;
    request: string;
    category: string;
    status: string;
    is_anonymous: boolean;
    user: { id: number; name: string };
    supports: Support[];
    supports_count: number;
    answered_testimony: string | null;
    answered_at: string | null;
    created_at: string;
    has_supported: boolean;
}

interface Props {
    auth?: { user?: { id: number; first_name: string; last_name: string; email: string } | null };
    prayerRequest: PrayerRequest;
}

export default function PrayerRequestShow({ auth, prayerRequest }: Props) {
    const { data, setData, post, processing, reset } = useForm({
        message: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(`/prayer-requests/${prayerRequest.id}/support`, {
            onSuccess: () => reset(),
        });
    };

    return (
        <MainLayout user={auth?.user} title={prayerRequest.title}>
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-4xl">
                    <div className="mb-6">
                        <Link href="/prayer-requests" className="text-primary hover:underline mb-4 inline-block">
                            ← Back to Prayer Requests
                        </Link>
                    </div>

                    {/* Prayer Request */}
                    <Card className="mb-6">
                        <CardHeader>
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <CardTitle className="text-3xl">{prayerRequest.title}</CardTitle>
                                <div className="flex items-center gap-2">
                                    {prayerRequest.status === 'answered' && (
                                        <Badge variant="default" className="bg-green-600">
                                            <CheckCircle className="h-3 w-3 mr-1" />
                                            Answered
                                        </Badge>
                                    )}
                                    <Badge variant="outline">{prayerRequest.category}</Badge>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span>by {prayerRequest.user.name}</span>
                                <span>·</span>
                                <span>{prayerRequest.created_at}</span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                                {prayerRequest.request}
                            </p>

                            {prayerRequest.status === 'answered' && prayerRequest.answered_testimony && (
                                <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
                                    <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2 flex items-center gap-2">
                                        <CheckCircle className="h-4 w-4" />
                                        Prayer Answered!
                                    </h4>
                                    <p className="text-green-700 dark:text-green-300 text-sm whitespace-pre-wrap">
                                        {prayerRequest.answered_testimony}
                                    </p>
                                    {prayerRequest.answered_at && (
                                        <p className="text-green-600 dark:text-green-400 text-xs mt-2">
                                            Answered {prayerRequest.answered_at}
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="flex items-center gap-2 pt-2 border-t">
                                <Heart className="h-4 w-4 text-primary" />
                                <span className="text-sm text-muted-foreground">
                                    {prayerRequest.supports_count}{' '}
                                    {prayerRequest.supports_count === 1 ? 'person' : 'people'} praying
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Prayer Support Section */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold">
                            Prayer Support ({prayerRequest.supports.length})
                        </h2>

                        {prayerRequest.supports.map((support) => (
                            <Card key={support.id}>
                                <CardContent className="pt-6">
                                    <div className="flex items-start gap-3">
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback className="text-xs">
                                                {support.user.name
                                                    .split(' ')
                                                    .map((n) => n[0])
                                                    .join('')}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-medium">{support.user.name}</span>
                                                <span className="text-sm text-muted-foreground">
                                                    {support.created_at}
                                                </span>
                                            </div>
                                            <p className="text-muted-foreground">{support.message}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                        {/* Support Form */}
                        {auth?.user && !prayerRequest.has_supported && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Pray & Support</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={submit} className="space-y-4">
                                        <Textarea
                                            value={data.message}
                                            onChange={(e) => setData('message', e.target.value)}
                                            placeholder="Share a word of encouragement or let them know you're praying..."
                                            rows={3}
                                            required
                                        />
                                        <Button type="submit" disabled={processing}>
                                            <Heart className="h-4 w-4 mr-2" />
                                            {processing ? 'Sending...' : 'I\'m Praying For You'}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        )}

                        {auth?.user && prayerRequest.has_supported && (
                            <Card>
                                <CardContent className="py-6 text-center text-muted-foreground">
                                    <Heart className="h-6 w-6 mx-auto mb-2 text-primary" />
                                    You are praying for this request. Thank you!
                                </CardContent>
                            </Card>
                        )}

                        {!auth?.user && (
                            <Card>
                                <CardContent className="py-8 text-center">
                                    <p className="text-muted-foreground mb-4">
                                        Login to offer your prayer support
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
