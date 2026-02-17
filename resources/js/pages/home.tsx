import { Link } from '@inertiajs/react';
import { Button } from '../components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Building2, Calendar, MessageSquare, Users, Heart, TrendingUp } from 'lucide-react';
import MainLayout from '../layouts/main-layout';

interface HomeProps {
    auth?: {
        user?: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        } | null;
    };
}

export default function Home({ auth }: HomeProps) {
    return (
        <MainLayout user={auth?.user} title="UMC Zimbabwe Connect & Commerce">
            <div className="min-h-screen bg-background">
                {/* Hero Section */}
                <section className="relative bg-gradient-to-b from-primary/5 to-background py-20 px-4">
                    <div className="container mx-auto max-w-6xl">
                        <div className="text-center space-y-6">
                            <h1 className="text-4xl md:text-6xl font-bold text-balance">
                                UMC Zimbabwe Connect & Commerce
                            </h1>
                            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                                A faith-aligned business networking platform connecting United Methodist Church
                                members across Zimbabwe
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                                <Button asChild size="lg">
                                    <Link href="/register">Join the Community</Link>
                                </Button>
                                <Button asChild variant="outline" size="lg">
                                    <Link href="/marketplace">Explore Marketplace</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="py-16 px-4">
                    <div className="container mx-auto max-w-6xl">
                        <h2 className="text-3xl font-bold text-center mb-12">Platform Features</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <Card>
                                <CardHeader>
                                    <Users className="h-10 w-10 mb-2 text-primary" />
                                    <CardTitle>Member Profiles</CardTitle>
                                    <CardDescription>
                                        Connect with verified UMC members and showcase your professional skills
                                    </CardDescription>
                                </CardHeader>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <Building2 className="h-10 w-10 mb-2 text-primary" />
                                    <CardTitle>Business Directory</CardTitle>
                                    <CardDescription>
                                        Discover faith-aligned businesses and services within the UMC community
                                    </CardDescription>
                                </CardHeader>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <Calendar className="h-10 w-10 mb-2 text-primary" />
                                    <CardTitle>Events & Calendar</CardTitle>
                                    <CardDescription>
                                        Stay updated on church events, business workshops, and networking opportunities
                                    </CardDescription>
                                </CardHeader>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <MessageSquare className="h-10 w-10 mb-2 text-primary" />
                                    <CardTitle>Communication Hub</CardTitle>
                                    <CardDescription>
                                        Engage in discussions, share insights, and collaborate with fellow members
                                    </CardDescription>
                                </CardHeader>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <Heart className="h-10 w-10 mb-2 text-primary" />
                                    <CardTitle>Faith & Community</CardTitle>
                                    <CardDescription>
                                        Access daily devotions, prayer requests, and share testimonies
                                    </CardDescription>
                                </CardHeader>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <TrendingUp className="h-10 w-10 mb-2 text-primary" />
                                    <CardTitle>Economic Empowerment</CardTitle>
                                    <CardDescription>
                                        Access resources, mentorship, and opportunities for business growth
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-16 px-4 bg-muted/30">
                    <div className="container mx-auto max-w-6xl">
                        <div className="grid md:grid-cols-3 gap-8 text-center">
                            <div>
                                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                                <div className="text-muted-foreground">Active Members</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-primary mb-2">200+</div>
                                <div className="text-muted-foreground">Businesses Listed</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                                <div className="text-muted-foreground">Monthly Events</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 px-4">
                    <div className="container mx-auto max-w-4xl text-center space-y-6">
                        <h2 className="text-3xl font-bold">Ready to Connect?</h2>
                        <p className="text-lg text-muted-foreground">
                            Join our growing community of faith-driven entrepreneurs and professionals
                        </p>
                        <Button asChild size="lg">
                            <Link href="/register">Get Started Today</Link>
                        </Button>
                    </div>
                </section>
            </div>
        </MainLayout>
    );
}
