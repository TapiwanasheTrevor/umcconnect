import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Search, MapPin, Briefcase } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { useState } from 'react';
import MainLayout from '../../layouts/main-layout';

interface Member {
    id: number;
    first_name: string;
    last_name: string;
    profile_image?: string;
    profession?: string;
    society_name: string;
    skills: string[];
    businesses_count: number;
}

interface MembersProps {
    auth?: {
        user?: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        } | null;
    };
    members: Member[];
}

export default function Members({ auth, members }: MembersProps) {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredMembers = members.filter((member) => {
        const matchesSearch =
            `${member.first_name} ${member.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
            member.profession?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            member.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()));

        return matchesSearch;
    });

    return (
        <MainLayout user={auth?.user} title="UMC Members Directory">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold mb-2">Members Directory</h1>
                        <p className="text-muted-foreground text-lg">
                            Connect with verified UMC members across Zimbabwe
                        </p>
                    </div>

                    {/* Search */}
                    <div className="mb-8">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by name, profession, or skills..."
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Results Count */}
                    <p className="text-sm text-muted-foreground mb-4">
                        Showing {filteredMembers.length} {filteredMembers.length === 1 ? 'member' : 'members'}
                    </p>

                    {/* Members Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredMembers.map((member) => (
                            <Card key={member.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="flex items-center gap-4 mb-2">
                                        <Avatar className="h-16 w-16">
                                            <AvatarImage src={member.profile_image} />
                                            <AvatarFallback>
                                                {member.first_name[0]}
                                                {member.last_name[0]}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <CardTitle>
                                                {member.first_name} {member.last_name}
                                            </CardTitle>
                                            {member.profession && (
                                                <CardDescription className="flex items-center gap-1">
                                                    <Briefcase className="h-3 w-3" />
                                                    {member.profession}
                                                </CardDescription>
                                            )}
                                        </div>
                                    </div>
                                    <CardDescription className="flex items-center gap-1 text-sm">
                                        <MapPin className="h-3 w-3" />
                                        {member.society_name}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {member.skills.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {member.skills.slice(0, 3).map((skill, index) => (
                                                <Badge key={index} variant="outline">
                                                    {skill}
                                                </Badge>
                                            ))}
                                            {member.skills.length > 3 && (
                                                <Badge variant="outline">+{member.skills.length - 3} more</Badge>
                                            )}
                                        </div>
                                    )}
                                    {member.businesses_count > 0 && (
                                        <p className="text-sm text-muted-foreground">
                                            {member.businesses_count}{' '}
                                            {member.businesses_count === 1 ? 'business' : 'businesses'}
                                        </p>
                                    )}
                                    <Button asChild className="w-full">
                                        <Link href={`/members/${member.id}`}>View Profile</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* No Results */}
                    {filteredMembers.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-muted-foreground mb-4">No members found matching your search</p>
                            <Button variant="outline" onClick={() => setSearchQuery('')}>
                                Clear Search
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
