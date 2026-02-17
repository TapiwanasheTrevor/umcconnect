import { Button } from '@/frontend/components/ui/button';
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/frontend/components/ui/card';
import { dashboard, login, register } from '@/routes';
import { index as marketplaceIndex } from '@/routes/marketplace';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    Building2,
    Calendar,
    Heart,
    Menu,
    MessageSquare,
    TrendingUp,
    Users,
    X,
} from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';
import { useState } from 'react';

type WelcomeProps = {
    canRegister?: boolean;
};

type Feature = {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    title: string;
    description: string;
};

type Stat = {
    value: string;
    label: string;
};

const features: Feature[] = [
    {
        icon: Users,
        title: 'Member Profiles',
        description:
            'Connect with verified UMC members and showcase your professional skills.',
    },
    {
        icon: Building2,
        title: 'Business Directory',
        description:
            'Discover faith-aligned businesses and services within the UMC community.',
    },
    {
        icon: Calendar,
        title: 'Events & Calendar',
        description:
            'Stay updated on church events, business workshops, and networking opportunities.',
    },
    {
        icon: MessageSquare,
        title: 'Communication Hub',
        description:
            'Engage in discussions, share insights, and collaborate with fellow members.',
    },
    {
        icon: Heart,
        title: 'Faith & Community',
        description:
            'Access daily devotions, prayer requests, and share testimonies with others.',
    },
    {
        icon: TrendingUp,
        title: 'Economic Empowerment',
        description:
            'Leverage resources, mentorship, and opportunities for business growth.',
    },
];

const stats: Stat[] = [
    { value: '500+', label: 'Active Members' },
    { value: '200+', label: 'Businesses Listed' },
    { value: '50+', label: 'Monthly Events' },
];

export default function Welcome({ canRegister = true }: WelcomeProps) {
    const { auth } = usePage<SharedData>().props;
    const isAuthenticated = Boolean(auth?.user);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navigation = [
        { label: 'Marketplace', href: '/marketplace' },
        { label: 'Members', href: '/members' },
        { label: 'Events', href: '/events' },
        { label: 'Community', href: '/community' },
        { label: 'Discussions', href: '/discussions' },
    ];

    return (
        <>
            <Head title="UMC Zimbabwe Connect & Commerce" />
            <div className="min-h-screen bg-background text-foreground">
                <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75">
                    <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
                        <div className="text-lg font-semibold">
                            UMC Zimbabwe Connect & Commerce
                        </div>
                        <nav className="hidden items-center gap-6 text-sm md:flex">
                            {navigation.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="font-medium text-muted-foreground transition-colors hover:text-primary"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            {isAuthenticated ? (
                                <Button asChild variant="outline">
                                    <Link href={dashboard()}>Dashboard</Link>
                                </Button>
                            ) : (
                                <>
                                    <Button asChild variant="ghost">
                                        <Link href={login()}>Log in</Link>
                                    </Button>
                                    {canRegister && (
                                        <Button asChild>
                                            <Link href={register()}>
                                                Create account
                                            </Link>
                                        </Button>
                                    )}
                                </>
                            )}
                        </nav>
                        <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
                            onClick={() => setMobileMenuOpen((open) => !open)}
                            aria-label="Toggle navigation"
                        >
                            {mobileMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                    {mobileMenuOpen && (
                        <div className="border-t bg-background/95 md:hidden">
                            <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-4">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className="rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                                {isAuthenticated ? (
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="w-full justify-center"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <Link href={dashboard()}>Dashboard</Link>
                                    </Button>
                                ) : (
                                    <div className="flex flex-col gap-2 pt-2">
                                        <Button
                                            asChild
                                            variant="ghost"
                                            className="w-full justify-center"
                                            onClick={() =>
                                                setMobileMenuOpen(false)
                                            }
                                        >
                                            <Link href={login()}>Log in</Link>
                                        </Button>
                                        {canRegister && (
                                            <Button
                                                asChild
                                                className="w-full justify-center"
                                                onClick={() =>
                                                    setMobileMenuOpen(false)
                                                }
                                            >
                                                <Link href={register()}>
                                                    Create account
                                                </Link>
                                            </Button>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </header>
                <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-16">
                    <section className="space-y-10 text-center">
                        <div className="space-y-4">
                            <span className="inline-flex items-center justify-center rounded-full border border-primary/20 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-primary">
                                Faith-aligned networking
                            </span>
                            <h1 className="text-balance text-4xl font-bold md:text-5xl">
                                Connect, collaborate, and grow with the UMC
                                business community
                            </h1>
                            <p className="mx-auto max-w-2xl text-balance text-lg text-muted-foreground">
                                UMC Zimbabwe Connect & Commerce brings together
                                entrepreneurs, professionals, and ministries to
                                foster collaboration, opportunities, and shared
                                growth rooted in faith.
                            </p>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                            <Button asChild size="lg">
                                <Link href={register()}>
                                    Join the community
                                </Link>
                            </Button>
                            <Button asChild size="lg" variant="outline">
                                <Link href={marketplaceIndex()}>
                                    Explore marketplace
                                </Link>
                            </Button>
                        </div>
                    </section>

                    <section className="space-y-10">
                        <header className="space-y-2 text-center">
                            <h2 className="text-3xl font-semibold">
                                Platform Features
                            </h2>
                            <p className="text-muted-foreground">
                                Everything members need to stay connected, share
                                resources, and build together.
                            </p>
                        </header>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {features.map(({ icon: Icon, title, description }) => (
                                <Card key={title}>
                                    <CardHeader>
                                        <Icon className="mb-2 h-10 w-10 text-primary" />
                                        <CardTitle>{title}</CardTitle>
                                        <CardDescription>
                                            {description}
                                        </CardDescription>
                                    </CardHeader>
                                </Card>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-2xl border bg-muted/50 p-8 md:p-12">
                        <div className="grid gap-12 md:grid-cols-3">
                            {stats.map(({ value, label }) => (
                                <div
                                    key={label}
                                    className="text-center md:text-left"
                                >
                                    <div className="text-4xl font-bold text-primary">
                                        {value}
                                    </div>
                                    <div className="text-muted-foreground">
                                        {label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-3xl border bg-gradient-to-b from-primary/10 via-background to-background px-6 py-16 text-center md:px-16">
                        <div className="mx-auto max-w-3xl space-y-6">
                            <h2 className="text-balance text-3xl font-semibold md:text-4xl">
                                Ready to take your ministry or business to the
                                next level?
                            </h2>
                            <p className="text-lg text-muted-foreground">
                                Become part of a trusted network of UMC members
                                who are championing faith-driven impact across
                                Zimbabwe and beyond.
                            </p>
                            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                                <Button asChild size="lg">
                                    <Link href={register()}>
                                        Get started today
                                    </Link>
                                </Button>
                                <Button asChild size="lg" variant="ghost">
                                    <Link href={login()}>
                                        Already have an account?
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}
