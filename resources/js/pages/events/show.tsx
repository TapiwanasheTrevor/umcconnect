import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import {
    Calendar as CalendarIcon,
    MapPin,
    Users,
    Clock,
    Globe,
    DollarSign,
    User,
    CheckCircle2,
} from 'lucide-react';
import { Link, router } from '@inertiajs/react';
import { register } from '@/routes/events';
import MainLayout from '../../layouts/main-layout';
import { format } from 'date-fns';

interface EventProps {
    auth?: {
        user?: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        } | null;
    };
    event: {
        id: number;
        title: string;
        description: string;
        category: string;
        start_date: string;
        end_date: string;
        venue_name: string;
        venue_address: string;
        is_online: boolean;
        online_link?: string;
        requires_registration: boolean;
        registration_deadline?: string;
        max_attendees?: number;
        registration_fee?: number;
        image_url?: string;
        organizer: {
            id: number;
            name: string;
            society: string;
        };
        registrations_count: number;
        is_registered: boolean;
        is_full: boolean;
    };
}

export default function EventShow({ auth, event }: EventProps) {
    const handleRegister = () => {
        router.post(register(event.id));
    };

    const canRegister =
        auth?.user &&
        event.requires_registration &&
        !event.is_registered &&
        !event.is_full &&
        (!event.registration_deadline || new Date(event.registration_deadline) > new Date());

    return (
        <MainLayout user={auth?.user} title={event.title}>
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    <div className="mb-6">
                        <Link href="/events" className="text-primary hover:underline mb-4 inline-block">
                            ← Back to Events
                        </Link>
                    </div>

                    {/* Event Image */}
                    {event.image_url && (
                        <div className="mb-6 rounded-lg overflow-hidden">
                            <img
                                src={event.image_url}
                                alt={event.title}
                                className="w-full h-64 object-cover"
                            />
                        </div>
                    )}

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            <Card>
                                <CardHeader>
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1">
                                            <CardTitle className="text-3xl mb-2">{event.title}</CardTitle>
                                            <Badge variant="outline">{event.category}</Badge>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground whitespace-pre-wrap">{event.description}</p>
                                </CardContent>
                            </Card>

                            {/* Event Details */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Event Details</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <CalendarIcon className="h-5 w-5 text-muted-foreground mt-0.5" />
                                        <div>
                                            <p className="font-medium">Date & Time</p>
                                            <p className="text-sm text-muted-foreground">
                                                {format(new Date(event.start_date), 'PPP p')}
                                                {event.end_date && event.start_date !== event.end_date && (
                                                    <> - {format(new Date(event.end_date), 'PPP p')}</>
                                                )}
                                            </p>
                                        </div>
                                    </div>

                                    {event.is_online ? (
                                        <div className="flex items-start gap-3">
                                            <Globe className="h-5 w-5 text-muted-foreground mt-0.5" />
                                            <div>
                                                <p className="font-medium">Online Event</p>
                                                {event.is_registered && event.online_link && (
                                                    <a
                                                        href={event.online_link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-sm text-primary hover:underline"
                                                    >
                                                        Join Event
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex items-start gap-3">
                                            <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                                            <div>
                                                <p className="font-medium">{event.venue_name}</p>
                                                <p className="text-sm text-muted-foreground">{event.venue_address}</p>
                                            </div>
                                        </div>
                                    )}

                                    {event.registration_fee && event.registration_fee > 0 && (
                                        <div className="flex items-start gap-3">
                                            <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                                            <div>
                                                <p className="font-medium">Registration Fee</p>
                                                <p className="text-sm text-muted-foreground">
                                                    ${event.registration_fee}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {event.max_attendees && (
                                        <div className="flex items-start gap-3">
                                            <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
                                            <div>
                                                <p className="font-medium">Capacity</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {event.registrations_count} / {event.max_attendees} registered
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {event.registration_deadline && (
                                        <div className="flex items-start gap-3">
                                            <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                                            <div>
                                                <p className="font-medium">Registration Deadline</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {format(new Date(event.registration_deadline), 'PPP')}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Registration Card */}
                            {event.requires_registration && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg">Registration</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        {event.is_registered ? (
                                            <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                                                <CheckCircle2 className="h-5 w-5" />
                                                <span className="font-medium">You're registered!</span>
                                            </div>
                                        ) : event.is_full ? (
                                            <div className="text-center py-3">
                                                <p className="text-muted-foreground">This event is full</p>
                                            </div>
                                        ) : canRegister ? (
                                            <Button onClick={handleRegister} className="w-full">
                                                Register for Event
                                            </Button>
                                        ) : !auth?.user ? (
                                            <Button asChild className="w-full">
                                                <Link href="/login">Login to Register</Link>
                                            </Button>
                                        ) : null}

                                        <p className="text-sm text-muted-foreground text-center">
                                            {event.registrations_count}{' '}
                                            {event.registrations_count === 1 ? 'person' : 'people'} registered
                                        </p>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Organizer Card */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <User className="h-5 w-5" />
                                        Organizer
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Link
                                        href={`/members/${event.organizer.id}`}
                                        className="flex items-center gap-3 hover:bg-muted p-2 rounded-lg -m-2"
                                    >
                                        <Avatar>
                                            <AvatarFallback>
                                                {event.organizer.name
                                                    .split(' ')
                                                    .map((n) => n[0])
                                                    .join('')}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium">{event.organizer.name}</p>
                                            <p className="text-sm text-muted-foreground">{event.organizer.society}</p>
                                        </div>
                                    </Link>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
