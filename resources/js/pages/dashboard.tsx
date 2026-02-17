import { Link } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Users, Building2, Calendar, MessageSquare, TrendingUp, Heart } from 'lucide-react';
import MainLayout from '../layouts/main-layout';

interface DashboardStats {
    profile_views: number;
    profile_views_change: string;
    connections: number;
    connections_new: number;
    events_attended: number;
    events_upcoming: number;
    messages: number;
    messages_unread: number;
}

interface User {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    profile_image?: string;
}

interface DashboardProps {
    auth: {
        user: User;
    };
    stats?: DashboardStats;
}

export default function Dashboard({ auth, stats }: DashboardProps) {
    const user = auth.user;

    return (
        <MainLayout user={user} title="Dashboard">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold mb-2">Welcome back, {user.first_name}!</h1>
                        <p className="text-muted-foreground text-lg">
                            Here's what's happening in your UMC community
                        </p>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Profile Views</CardTitle>
                                <Users className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats?.profile_views || 0}</div>
                                <p className="text-xs text-muted-foreground">
                                    {stats?.profile_views_change || '+0%'} from last month
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Connections</CardTitle>
                                <Users className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats?.connections || 0}</div>
                                <p className="text-xs text-muted-foreground">
                                    +{stats?.connections_new || 0} new this week
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Events Attended</CardTitle>
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats?.events_attended || 0}</div>
                                <p className="text-xs text-muted-foreground">
                                    {stats?.events_upcoming || 0} upcoming
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Messages</CardTitle>
                                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats?.messages || 0}</div>
                                <p className="text-xs text-muted-foreground">
                                    {stats?.messages_unread || 0} unread
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <Building2 className="h-10 w-10 mb-2 text-primary" />
                                <CardTitle>Marketplace</CardTitle>
                                <CardDescription>Browse businesses or list your own services</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button asChild className="w-full">
                                    <Link href="/marketplace">Explore Marketplace</Link>
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <Calendar className="h-10 w-10 mb-2 text-primary" />
                                <CardTitle>Events</CardTitle>
                                <CardDescription>Discover and register for upcoming events</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button asChild className="w-full">
                                    <Link href="/events">View Events</Link>
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <Users className="h-10 w-10 mb-2 text-primary" />
                                <CardTitle>Members</CardTitle>
                                <CardDescription>Connect with other UMC members</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button asChild className="w-full">
                                    <Link href="/members">Browse Members</Link>
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <Heart className="h-10 w-10 mb-2 text-primary" />
                                <CardTitle>Community</CardTitle>
                                <CardDescription>Engage with devotions and prayer requests</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button asChild className="w-full">
                                    <Link href="/community">Visit Community Hub</Link>
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <MessageSquare className="h-10 w-10 mb-2 text-primary" />
                                <CardTitle>Messages</CardTitle>
                                <CardDescription>Check your conversations and notifications</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button asChild className="w-full bg-transparent" variant="outline">
                                    <Link href="/messages">View Messages</Link>
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <TrendingUp className="h-10 w-10 mb-2 text-primary" />
                                <CardTitle>My Profile</CardTitle>
                                <CardDescription>Update your information and settings</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button asChild className="w-full bg-transparent" variant="outline">
                                    <Link href="/profile">Manage Profile</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
