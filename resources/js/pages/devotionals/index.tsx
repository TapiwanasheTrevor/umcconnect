import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { BookOpen } from 'lucide-react';
import { Link } from '@inertiajs/react';
import MainLayout from '../../layouts/main-layout';

interface Devotional {
    id: number;
    title: string;
    date: string;
    scripture_reference: string;
    theme: string;
    image?: string;
    author: { id: number; name: string };
}

interface Props {
    auth?: { user?: { id: number; first_name: string; last_name: string; email: string } | null };
    devotionals: Devotional[];
}

export default function Devotionals({ auth, devotionals }: Props) {
    return (
        <MainLayout user={auth?.user} title="Devotionals">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-4xl">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold mb-2">Daily Devotionals</h1>
                        <p className="text-muted-foreground text-lg">
                            Your word is a lamp for my feet, a light on my path — Psalm 119:105
                        </p>
                    </div>

                    <div className="space-y-4">
                        {devotionals.map((devotional, index) => (
                            <Card
                                key={devotional.id}
                                className={`hover:shadow-md transition-shadow overflow-hidden ${index === 0 ? 'border-primary' : ''}`}
                            >
                                {devotional.image && index === 0 && (
                                    <div className="h-48 overflow-hidden">
                                        <img
                                            src={devotional.image}
                                            alt={devotional.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                )}
                                <CardHeader>
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <Link href={`/devotionals/${devotional.id}`}>
                                                <CardTitle className="text-xl hover:text-primary cursor-pointer flex items-center gap-2">
                                                    {index === 0 && (
                                                        <BookOpen className="h-5 w-5 text-primary" />
                                                    )}
                                                    {devotional.title}
                                                </CardTitle>
                                            </Link>
                                            <p className="text-sm text-primary mt-1">
                                                {devotional.scripture_reference}
                                            </p>
                                        </div>
                                        <Badge variant="outline">{devotional.theme}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                        <span>by {devotional.author.name}</span>
                                        <span>{devotional.date}</span>
                                    </div>
                                    {index === 0 && (
                                        <p className="text-xs text-primary font-medium mt-2">
                                            Today's Devotional
                                        </p>
                                    )}
                                </CardContent>
                            </Card>
                        ))}

                        {devotionals.length === 0 && (
                            <Card>
                                <CardContent className="py-12 text-center">
                                    <p className="text-muted-foreground">No devotionals available yet</p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
