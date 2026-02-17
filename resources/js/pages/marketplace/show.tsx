import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import {
    MapPin,
    Phone,
    Mail,
    Globe,
    CheckCircle2,
    Heart,
    Clock,
    CreditCard,
    User,
} from 'lucide-react';
import { Link } from '@inertiajs/react';
import MainLayout from '../../layouts/main-layout';

interface BusinessOwner {
    id: number;
    name: string;
    society: string;
}

interface Testimony {
    id: number;
    content: string;
    user: {
        name: string;
    };
    created_at: string;
}

interface Business {
    id: number;
    name: string;
    description: string;
    category: string;
    phone: string;
    email?: string;
    website?: string;
    address: string;
    location: string;
    verified: boolean;
    featured: boolean;
    logo_url?: string;
    images: string[];
    business_hours?: Record<string, any>;
    payment_methods: string[];
    owner: BusinessOwner;
    testimonies: Testimony[];
}

interface BusinessShowProps {
    auth?: {
        user?: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        } | null;
    };
    business: Business;
}

export default function BusinessShow({ auth, business }: BusinessShowProps) {
    const isOwner = auth?.user?.id === business.owner.id;

    return (
        <MainLayout user={auth?.user} title={business.name}>
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    {/* Header */}
                    <div className="mb-6">
                        <Link href="/marketplace" className="text-primary hover:underline mb-4 inline-block">
                            ← Back to Marketplace
                        </Link>

                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                            <div className="flex-1">
                                <div className="flex items-start gap-4 mb-4">
                                    {business.logo_url && (
                                        <img
                                            src={business.logo_url}
                                            alt={business.name}
                                            className="w-20 h-20 rounded-lg object-cover"
                                        />
                                    )}
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <h1 className="text-4xl font-bold">{business.name}</h1>
                                            {business.verified && (
                                                <Badge variant="secondary" className="gap-1">
                                                    <CheckCircle2 className="h-3 w-3" />
                                                    Verified
                                                </Badge>
                                            )}
                                            {business.featured && (
                                                <Badge variant="default">Featured</Badge>
                                            )}
                                        </div>
                                        <div className="flex flex-wrap gap-2 items-center text-muted-foreground">
                                            <Badge variant="outline">{business.category}</Badge>
                                            <span className="flex items-center gap-1">
                                                <MapPin className="h-4 w-4" />
                                                {business.location}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {isOwner && (
                                <div className="flex gap-2">
                                    <Button asChild variant="outline">
                                        <Link href={`/marketplace/${business.id}/edit`}>Edit Business</Link>
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Description */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>About</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground whitespace-pre-wrap">{business.description}</p>
                                </CardContent>
                            </Card>

                            {/* Images Gallery */}
                            {business.images && business.images.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Gallery</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                            {business.images.map((image, index) => (
                                                <img
                                                    key={index}
                                                    src={image}
                                                    alt={`${business.name} ${index + 1}`}
                                                    className="w-full h-32 object-cover rounded-lg"
                                                />
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Testimonies */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Heart className="h-5 w-5 text-primary" />
                                        Testimonies ({business.testimonies.length})
                                    </CardTitle>
                                    <CardDescription>What members are saying</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    {business.testimonies.length > 0 ? (
                                        <div className="space-y-4">
                                            {business.testimonies.map((testimony) => (
                                                <div key={testimony.id} className="border-b last:border-0 pb-4 last:pb-0">
                                                    <div className="flex items-start gap-3 mb-2">
                                                        <Avatar className="h-8 w-8">
                                                            <AvatarFallback className="text-xs">
                                                                {testimony.user.name
                                                                    .split(' ')
                                                                    .map((n) => n[0])
                                                                    .join('')}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <div className="flex-1">
                                                            <p className="font-medium text-sm">{testimony.user.name}</p>
                                                            <p className="text-xs text-muted-foreground">
                                                                {testimony.created_at}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground ml-11">
                                                        {testimony.content}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-muted-foreground text-center py-4">
                                            No testimonies yet. Be the first to share your experience!
                                        </p>
                                    )}

                                    {auth?.user && !isOwner && (
                                        <div className="mt-4 pt-4 border-t">
                                            <Button variant="outline" className="w-full">
                                                Share Your Testimony
                                            </Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Contact Information */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Contact Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <Phone className="h-5 w-5 text-muted-foreground" />
                                        <a href={`tel:${business.phone}`} className="hover:underline">
                                            {business.phone}
                                        </a>
                                    </div>
                                    {business.email && (
                                        <div className="flex items-center gap-3">
                                            <Mail className="h-5 w-5 text-muted-foreground" />
                                            <a href={`mailto:${business.email}`} className="hover:underline">
                                                {business.email}
                                            </a>
                                        </div>
                                    )}
                                    {business.website && (
                                        <div className="flex items-center gap-3">
                                            <Globe className="h-5 w-5 text-muted-foreground" />
                                            <a
                                                href={business.website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="hover:underline"
                                            >
                                                Visit Website
                                            </a>
                                        </div>
                                    )}
                                    <div className="flex items-start gap-3">
                                        <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                                        <span className="text-sm">{business.address}</span>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Payment Methods */}
                            {business.payment_methods && business.payment_methods.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg flex items-center gap-2">
                                            <CreditCard className="h-5 w-5" />
                                            Payment Methods
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex flex-wrap gap-2">
                                            {business.payment_methods.map((method) => (
                                                <Badge key={method} variant="secondary">
                                                    {method}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Business Owner */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <User className="h-5 w-5" />
                                        Business Owner
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Link
                                        href={`/members/${business.owner.id}`}
                                        className="flex items-center gap-3 hover:bg-muted p-2 rounded-lg -m-2"
                                    >
                                        <Avatar>
                                            <AvatarFallback>
                                                {business.owner.name
                                                    .split(' ')
                                                    .map((n) => n[0])
                                                    .join('')}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium">{business.owner.name}</p>
                                            <p className="text-sm text-muted-foreground">{business.owner.society}</p>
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
