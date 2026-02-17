import { PropsWithChildren } from 'react';
import { MainNav } from '../components/main-nav';
import { Head } from '@inertiajs/react';

interface User {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    profile_image?: string;
}

interface MainLayoutProps extends PropsWithChildren {
    user?: User | null;
    title?: string;
}

export default function MainLayout({ children, user, title }: MainLayoutProps) {
    return (
        <>
            {title && <Head title={title} />}
            <div className="min-h-screen bg-background">
                <MainNav user={user} />
                {children}
            </div>
        </>
    );
}
