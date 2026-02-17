import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import {
    MapPin,
    Phone,
    Mail,
    Globe,
    Linkedin,
    Briefcase,
    Building2,
    Calendar,
    Heart,
} from 'lucide-react';
import { Link } from '@inertiajs/react';
import MainLayout from '../../layouts/main-layout';

interface Society {
    name: string;
    circuit: string | null;
    district: string | null;
    conference: string | null;
}

interface Business {
    id: number;
    name: string;
    description: string;
    category: string;
    verified: boolean;
    testimonies_count: number;
}

interface Member {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone?: string;
    profile_image?: string;
    bio?: string;
    profession?: string;
    skills: string[];
    linkedin_url?: string;
    website_url?: string;
    society: Society;
    businesses: Business[];
    joined_at: string;
}

interface MemberShowProps {
    auth?: {
        user?: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        } | null;
    };
    member: Member;
}

export default function MemberShow({ auth, member }: MemberShowProps) {
    const fullName = `${member.first_name} ${member.last_name}`;
    const initials = `${member.first_name[0]}${member.last_name[0]}`;

    return (
        <MainLayout user={auth?.user} title={fullName}>
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    {/* Header */}
                    <div className="mb-6">
                        <Link href="/members" className="text-primary hover:underline mb-4 inline-block">
                            ← Back to Members Directory
                        </Link>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Profile Card */}
                        <div className="lg:col-span-1">
                            <Card>
                                <CardHeader className="text-center">
                                    <div className="flex justify-center mb-4">
                                        <Avatar className="h-32 w-32">
                                            {member.profile_image && (
                                                <AvatarImage src={member.profile_image} alt={fullName} />
                                            )}
                                            <AvatarFallback className="text-3xl">{initials}</AvatarFallback>
                                        </Avatar>
                                    </div>
                                    <CardTitle className="text-2xl">{fullName}</CardTitle>
                                    {member.profession && (
                                        <CardDescription className="flex items-center justify-center gap-1">
                                            <Briefcase className="h-4 w-4" />
                                            {member.profession}
                                        </CardDescription>
                                    )}
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {/* Church Information */}
                                    <div className="space-y-2 border-t pt-4">
                                        <h4 className="font-semibold text-sm">Church</h4>
                                        <div className="space-y-1 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-2">
                                                <MapPin className="h-4 w-4" />
                                                <span>{member.society.name}</span>
                                            </div>
                                            {member.society.circuit && (
                                                <div className="pl-6">{member.society.circuit} Circuit</div>
                                            )}
                                            {member.society.district && (
                                                <div className="pl-6">{member.society.district} District</div>
                                            )}
                                            {member.society.conference && (
                                                <div className="pl-6">{member.society.conference} Conference</div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Contact Information */}
                                    <div className="space-y-2 border-t pt-4">
                                        <h4 className="font-semibold text-sm">Contact</h4>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-sm">
                                                <Mail className="h-4 w-4 text-muted-foreground" />
                                                <a href={`mailto:${member.email}`} className="hover:underline">
                                                    {member.email}
                                                </a>
                                            </div>
                                            {member.phone && (
                                                <div className="flex items-center gap-2 text-sm">
                                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                                    <a href={`tel:${member.phone}`} className="hover:underline">
                                                        {member.phone}
                                                    </a>
                                                </div>
                                            )}
                                            {member.website_url && (
                                                <div className="flex items-center gap-2 text-sm">
                                                    <Globe className="h-4 w-4 text-muted-foreground" />
                                                    <a
                                                        href={member.website_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="hover:underline"
                                                    >
                                                        Website
                                                    </a>
                                                </div>
                                            )}
                                            {member.linkedin_url && (
                                                <div className="flex items-center gap-2 text-sm">
                                                    <Linkedin className="h-4 w-4 text-muted-foreground" />
                                                    <a
                                                        href={member.linkedin_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="hover:underline"
                                                    >
                                                        LinkedIn
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Member Since */}
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground border-t pt-4">
                                        <Calendar className="h-4 w-4" />
                                        <span>Member since {member.joined_at}</span>
                                    </div>

                                    {/* Action Buttons */}
                                    {auth?.user && (
                                        <div className="pt-4 border-t space-y-2">
                                            <Button className="w-full" variant="default">
                                                Send Message
                                            </Button>
                                            <Button className="w-full" variant="outline">
                                                Connect
                                            </Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* About */}
                            {member.bio && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>About</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground whitespace-pre-wrap">{member.bio}</p>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Skills */}
                            {member.skills && member.skills.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Skills & Expertise</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex flex-wrap gap-2">
                                            {member.skills.map((skill, index) => (
                                                <Badge key={index} variant="secondary">
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Businesses */}
                            {member.businesses && member.businesses.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Building2 className="h-5 w-5" />
                                            Businesses ({member.businesses.length})
                                        </CardTitle>
                                        <CardDescription>
                                            Businesses owned or managed by {member.first_name}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {member.businesses.map((business) => (
                                                <div
                                                    key={business.id}
                                                    className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                                                >
                                                    <div className="flex items-start justify-between mb-2">
                                                        <div>
                                                            <h3 className="font-semibold text-lg">{business.name}</h3>
                                                            <Badge variant="outline" className="mt-1">
                                                                {business.category}
                                                            </Badge>
                                                        </div>
                                                        {business.verified && (
                                                            <Badge variant="secondary">Verified</Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                                        {business.description}
                                                    </p>
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                                            <Heart className="h-4 w-4" />
                                                            <span>{business.testimonies_count} testimonies</span>
                                                        </div>
                                                        <Button asChild size="sm">
                                                            <Link href={`/marketplace/${business.id}`}>
                                                                View Business
                                                            </Link>
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* No Content Message */}
                            {!member.bio && (!member.skills || member.skills.length === 0) && (!member.businesses || member.businesses.length === 0) && (
                                <Card>
                                    <CardContent className="py-12 text-center">
                                        <p className="text-muted-foreground">
                                            This member hasn't added profile information yet.
                                        </p>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
