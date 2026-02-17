import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Heart, Plus, CheckCircle } from 'lucide-react';
import { Link } from '@inertiajs/react';
import MainLayout from '../../layouts/main-layout';

interface PrayerRequest {
    id: number;
    title: string;
    request: string;
    category: string;
    status: string;
    is_anonymous: boolean;
    user: { id: number; name: string };
    supports_count: number;
    answered_testimony: string | null;
    created_at: string;
}

interface Props {
    auth?: { user?: { id: number; first_name: string; last_name: string; email: string } | null };
    prayerRequests: PrayerRequest[];
    categories: string[];
}

export default function PrayerRequests({ auth, prayerRequests, categories }: Props) {
    return (
        <MainLayout user={auth?.user} title="Prayer Requests">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-4xl">
                    <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">Prayer Requests</h1>
                            <p className="text-muted-foreground text-lg">
                                Bear one another's burdens, and so fulfill the law of Christ — Galatians 6:2
                            </p>
                        </div>
                        {auth?.user && (
                            <Button asChild size="lg">
                                <Link href="/prayer-requests/create">
                                    <Plus className="h-4 w-4 mr-2" />
                                    New Request
                                </Link>
                            </Button>
                        )}
                    </div>

                    <div className="space-y-4">
                        {prayerRequests.map((pr) => (
                            <Card key={pr.id} className="hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <Link href={`/prayer-requests/${pr.id}`}>
                                                <CardTitle className="text-xl hover:text-primary cursor-pointer">
                                                    {pr.title}
                                                </CardTitle>
                                            </Link>
                                            <CardDescription className="mt-2 line-clamp-2">
                                                {pr.request}
                                            </CardDescription>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {pr.status === 'answered' && (
                                                <Badge variant="default" className="bg-green-600">
                                                    <CheckCircle className="h-3 w-3 mr-1" />
                                                    Answered
                                                </Badge>
                                            )}
                                            <Badge variant="outline">{pr.category}</Badge>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <span>by {pr.user.name}</span>
                                            <span>·</span>
                                            <span>{pr.created_at}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-muted-foreground">
                                            <Heart className="h-4 w-4" />
                                            <span className="text-sm">
                                                {pr.supports_count} praying
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                        {prayerRequests.length === 0 && (
                            <Card>
                                <CardContent className="py-12 text-center">
                                    <p className="text-muted-foreground mb-4">No prayer requests yet</p>
                                    {auth?.user && (
                                        <Button asChild>
                                            <Link href="/prayer-requests/create">
                                                Share Your Prayer Request
                                            </Link>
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
