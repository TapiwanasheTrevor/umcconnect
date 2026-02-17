import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Heart, BookOpen, Users, Plus } from 'lucide-react';
import { Link } from '@inertiajs/react';
import MainLayout from '../layouts/main-layout';

interface PrayerRequest {
    id: number;
    title: string;
    category: string;
    status: string;
    is_anonymous: boolean;
    created_at: string;
    supports_count: number;
}

interface CommunityProps {
    auth?: {
        user?: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        } | null;
    };
    prayer_requests: PrayerRequest[];
    devotional?: {
        id: number;
        title: string;
        scripture_reference: string;
        scripture_text: string;
        date: string;
    };
}

export default function Community({ auth, prayer_requests, devotional }: CommunityProps) {
    return (
        <MainLayout user={auth?.user} title="Community Hub">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold mb-2">Community Hub</h1>
                        <p className="text-muted-foreground text-lg">
                            Engage with daily devotions, prayer requests, and share testimonies
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Daily Devotional */}
                            {devotional && (
                                <Card>
                                    <CardHeader>
                                        <div className="flex items-center gap-2 mb-2">
                                            <BookOpen className="h-5 w-5 text-primary" />
                                            <CardTitle>Daily Devotional</CardTitle>
                                        </div>
                                        <CardDescription>{devotional.date}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div>
                                            <h3 className="font-bold text-lg mb-2">{devotional.title}</h3>
                                            <p className="text-sm font-medium text-primary mb-2">
                                                {devotional.scripture_reference}
                                            </p>
                                            <p className="text-sm text-muted-foreground italic">
                                                "{devotional.scripture_text}"
                                            </p>
                                        </div>
                                        <Button asChild variant="outline" className="w-full">
                                            <Link href={`/devotionals/${devotional.id}`}>Read Full Devotional</Link>
                                        </Button>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Prayer Requests */}
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Heart className="h-5 w-5 text-primary" />
                                            <CardTitle>Prayer Requests</CardTitle>
                                        </div>
                                        {auth?.user && (
                                            <Button asChild size="sm">
                                                <Link href="/prayer-requests/create">
                                                    <Plus className="h-4 w-4 mr-1" />
                                                    New Request
                                                </Link>
                                            </Button>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {prayer_requests.map((request) => (
                                            <div key={request.id} className="border-b last:border-0 pb-4 last:pb-0">
                                                <div className="flex items-start justify-between gap-2 mb-2">
                                                    <h4 className="font-medium">{request.title}</h4>
                                                    <Badge variant="outline">{request.category}</Badge>
                                                </div>
                                                <p className="text-sm text-muted-foreground mb-2">
                                                    {request.supports_count}{' '}
                                                    {request.supports_count === 1 ? 'person' : 'people'} praying
                                                </p>
                                                <Button asChild variant="link" size="sm" className="p-0 h-auto">
                                                    <Link href={`/prayer-requests/${request.id}`}>
                                                        Pray & Support
                                                    </Link>
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">Quick Links</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2">
                                    <Button asChild variant="outline" className="w-full justify-start">
                                        <Link href="/devotionals">
                                            <BookOpen className="h-4 w-4 mr-2" />
                                            All Devotionals
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" className="w-full justify-start">
                                        <Link href="/prayer-requests">
                                            <Heart className="h-4 w-4 mr-2" />
                                            All Prayer Requests
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" className="w-full justify-start">
                                        <Link href="/testimonies">
                                            <Users className="h-4 w-4 mr-2" />
                                            Testimonies
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
