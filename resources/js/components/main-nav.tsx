import { Link } from '@inertiajs/react';
import { Button } from './ui/button';
import { Menu, X, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback } from './ui/avatar';
import { router } from '@inertiajs/react';
import { NotificationsDropdown } from './notifications-dropdown';

interface User {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    profile_image?: string;
}

interface MainNavProps {
    user?: User | null;
}

export function MainNav({ user }: MainNavProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <Link href="/" className="font-bold text-xl">
                        UMC Connect
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link
                            href="/marketplace"
                            className="text-sm font-medium hover:text-primary transition-colors"
                        >
                            Marketplace
                        </Link>
                        <Link
                            href="/members"
                            className="text-sm font-medium hover:text-primary transition-colors"
                        >
                            Members
                        </Link>
                        <Link
                            href="/events"
                            className="text-sm font-medium hover:text-primary transition-colors"
                        >
                            Events
                        </Link>
                        <Link
                            href="/community"
                            className="text-sm font-medium hover:text-primary transition-colors"
                        >
                            Community
                        </Link>
                        <Link
                            href="/discussions"
                            className="text-sm font-medium hover:text-primary transition-colors"
                        >
                            Discussions
                        </Link>
                        <Link
                            href="/church-directory"
                            className="text-sm font-medium hover:text-primary transition-colors"
                        >
                            Directory
                        </Link>
                        {user && (
                            <Link
                                href="/messages"
                                className="text-sm font-medium hover:text-primary transition-colors"
                            >
                                Messages
                            </Link>
                        )}

                        {user && <NotificationsDropdown />}

                        {user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                                        <Avatar>
                                            <AvatarFallback>
                                                {user.first_name[0]}
                                                {user.last_name[0]}
                                            </AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56">
                                    <DropdownMenuLabel>
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium">
                                                {user.first_name} {user.last_name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">{user.email}</p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href="/profile">
                                            <User className="mr-2 h-4 w-4" />
                                            Profile
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href="/dashboard">Dashboard</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={handleLogout}>
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Log out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <>
                                <Button asChild variant="ghost">
                                    <Link href="/login">Login</Link>
                                </Button>
                                <Button asChild>
                                    <Link href="/register">Sign Up</Link>
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 space-y-4">
                        <Link
                            href="/marketplace"
                            className="block text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Marketplace
                        </Link>
                        <Link
                            href="/members"
                            className="block text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Members
                        </Link>
                        <Link
                            href="/events"
                            className="block text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Events
                        </Link>
                        <Link
                            href="/community"
                            className="block text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Community
                        </Link>
                        <Link
                            href="/discussions"
                            className="block text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Discussions
                        </Link>
                        <Link
                            href="/church-directory"
                            className="block text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Directory
                        </Link>
                        {user && (
                            <Link
                                href="/messages"
                                className="block text-sm font-medium hover:text-primary transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Messages
                            </Link>
                        )}

                        {user ? (
                            <>
                                <div className="pt-2 border-t">
                                    <p className="text-sm font-medium mb-2">
                                        {user.first_name} {user.last_name}
                                    </p>
                                    <div className="flex flex-col gap-2">
                                        <Button asChild variant="ghost" className="w-full justify-start">
                                            <Link href="/profile">Profile</Link>
                                        </Button>
                                        <Button asChild variant="ghost" className="w-full justify-start">
                                            <Link href="/dashboard">Dashboard</Link>
                                        </Button>
                                        <Button
                                            onClick={handleLogout}
                                            variant="ghost"
                                            className="w-full justify-start"
                                        >
                                            Log out
                                        </Button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-col gap-2 pt-2">
                                <Button asChild variant="ghost" className="w-full">
                                    <Link href="/login">Login</Link>
                                </Button>
                                <Button asChild className="w-full">
                                    <Link href="/register">Sign Up</Link>
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}
