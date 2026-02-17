import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Calendar as CalendarIcon, MapPin, Users, Clock } from 'lucide-react';
import { Link } from '@inertiajs/react';
import MainLayout from '../layouts/main-layout';

interface Event {
    id: number;
    title: string;
    description: string;
    category: string;
    start_date: string;
    end_date: string;
    venue_name: string;
    is_online: boolean;
    requires_registration: boolean;
    max_attendees?: number;
    registrations_count: number;
    banner_image?: string;
}

interface EventsProps {
    auth?: {
        user?: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        } | null;
    };
    events: Event[];
}

export default function Events({ auth, events }: EventsProps) {
    return (
        <MainLayout user={auth?.user} title="Events & Calendar">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold mb-2">Events & Calendar</h1>
                        <p className="text-muted-foreground text-lg">
                            Stay updated on church events, business workshops, and networking opportunities
                        </p>
                    </div>

                    {/* Events Grid */}
                    <div className="grid md:grid-cols-2 gap-6">
                        {events.map((event) => (
                            <Card key={event.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                                {event.banner_image && (
                                    <div className="h-40 overflow-hidden">
                                        <img
                                            src={event.banner_image}
                                            alt={event.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                )}
                                <CardHeader>
                                    <div className="flex items-start justify-between mb-2">
                                        <CardTitle className="text-xl">{event.title}</CardTitle>
                                        <Badge variant="outline">{event.category}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>

                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <CalendarIcon className="h-4 w-4" />
                                            <span>{new Date(event.start_date).toLocaleDateString()}</span>
                                            {event.start_date !== event.end_date && (
                                                <>
                                                    <span>-</span>
                                                    <span>{new Date(event.end_date).toLocaleDateString()}</span>
                                                </>
                                            )}
                                        </div>

                                        {event.is_online ? (
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <Clock className="h-4 w-4" />
                                                <span>Online Event</span>
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <MapPin className="h-4 w-4" />
                                                <span>{event.venue_name}</span>
                                            </div>
                                        )}

                                        {event.requires_registration && (
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <Users className="h-4 w-4" />
                                                <span>
                                                    {event.registrations_count}{' '}
                                                    {event.max_attendees && `/ ${event.max_attendees}`} registered
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex gap-2">
                                        <Button asChild className="flex-1">
                                            <Link href={`/events/${event.id}`}>View Details</Link>
                                        </Button>
                                        {auth?.user && event.requires_registration && (
                                            <Button asChild variant="outline" className="flex-1">
                                                <Link href={`/events/${event.id}/register`}>Register</Link>
                                            </Button>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {events.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-muted-foreground">No upcoming events at this time</p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
