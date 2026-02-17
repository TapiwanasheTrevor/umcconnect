import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Search, MapPin, Heart, Plus } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import MainLayout from '../../layouts/main-layout';

interface Business {
    id: number;
    name: string;
    description: string;
    category: string;
    location: string;
    verified: boolean;
    testimony_score: number;
    testimonies_count: number;
    logo?: string;
}

interface MarketplaceProps {
    auth?: {
        user?: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        } | null;
    };
    businesses: Business[];
    categories: string[];
    locations: string[];
}

export default function Marketplace({ auth, businesses, categories, locations }: MarketplaceProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All Categories');
    const [selectedLocation, setSelectedLocation] = useState('All Locations');

    const filteredBusinesses = businesses.filter((business) => {
        const matchesSearch =
            business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            business.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            business.category.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory = selectedCategory === 'All Categories' || business.category === selectedCategory;
        const matchesLocation = selectedLocation === 'All Locations' || business.location === selectedLocation;

        return matchesSearch && matchesCategory && matchesLocation;
    });

    return (
        <MainLayout user={auth?.user} title="Business Marketplace">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    {/* Header */}
                    <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">Business Marketplace</h1>
                            <p className="text-muted-foreground text-lg">
                                Discover faith-aligned businesses and services within the UMC community
                            </p>
                        </div>
                        {auth?.user && (
                            <Button asChild size="lg">
                                <Link href="/marketplace/create">
                                    <Plus className="h-4 w-4 mr-2" />
                                    List Your Business
                                </Link>
                            </Button>
                        )}
                    </div>

                    {/* Search and Filters */}
                    <div className="mb-8 flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search businesses, services, or categories..."
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                            <SelectTrigger className="w-full md:w-[200px]">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((category) => (
                                    <SelectItem key={category} value={category}>
                                        {category}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                            <SelectTrigger className="w-full md:w-[200px]">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {locations.map((location) => (
                                    <SelectItem key={location} value={location}>
                                        {location}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Results Count */}
                    <p className="text-sm text-muted-foreground mb-4">
                        Showing {filteredBusinesses.length}{' '}
                        {filteredBusinesses.length === 1 ? 'business' : 'businesses'}
                    </p>

                    {/* Business Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredBusinesses.map((business) => (
                            <Card key={business.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                                {business.logo && (
                                    <div className="h-40 overflow-hidden">
                                        <img
                                            src={business.logo}
                                            alt={business.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                )}
                                <CardHeader>
                                    <div className="flex items-start justify-between mb-2">
                                        <CardTitle className="text-xl">{business.name}</CardTitle>
                                        {business.verified && (
                                            <Badge variant="secondary" className="ml-2">
                                                Verified
                                            </Badge>
                                        )}
                                    </div>
                                    <CardDescription className="flex items-center gap-2 text-sm">
                                        <MapPin className="h-4 w-4" />
                                        {business.location}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <Badge variant="outline">{business.category}</Badge>
                                    <p className="text-sm text-muted-foreground line-clamp-2">{business.description}</p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center">
                                            <Heart className="h-4 w-4 fill-primary text-primary" />
                                            <span className="ml-1 font-medium">{business.testimony_score}</span>
                                        </div>
                                        <span className="text-sm text-muted-foreground">
                                            ({business.testimonies_count} testimonies)
                                        </span>
                                    </div>
                                    <Button asChild className="w-full">
                                        <Link href={`/marketplace/${business.id}`}>View Details</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* No Results */}
                    {filteredBusinesses.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-muted-foreground mb-4">No businesses found matching your criteria</p>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('All Categories');
                                    setSelectedLocation('All Locations');
                                }}
                            >
                                Clear Filters
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
