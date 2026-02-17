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
    scripture_text: string;
    reflection: string;
    prayer: string;
    theme: string;
    tags: string[];
    image?: string;
    author: { id: number; name: string };
}

interface Props {
    auth?: { user?: { id: number; first_name: string; last_name: string; email: string } | null };
    devotional: Devotional;
}

export default function DevotionalShow({ auth, devotional }: Props) {
    return (
        <MainLayout user={auth?.user} title={devotional.title}>
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-3xl">
                    <div className="mb-6">
                        <Link href="/devotionals" className="text-primary hover:underline mb-4 inline-block">
                            ← Back to Devotionals
                        </Link>
                    </div>

                    {devotional.image && (
                        <div className="mb-6 rounded-lg overflow-hidden">
                            <img
                                src={devotional.image}
                                alt={devotional.title}
                                className="w-full h-64 object-cover"
                            />
                        </div>
                    )}

                    <Card>
                        <CardHeader className="space-y-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <BookOpen className="h-4 w-4" />
                                <span>Daily Devotional</span>
                                <span>·</span>
                                <span>{devotional.date}</span>
                            </div>
                            <CardTitle className="text-3xl">{devotional.title}</CardTitle>
                            <div className="flex items-center gap-2 flex-wrap">
                                <Badge variant="outline">{devotional.theme}</Badge>
                                {devotional.tags.map((tag) => (
                                    <Badge key={tag} variant="secondary" className="text-xs">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            {/* Scripture */}
                            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                                <h3 className="font-semibold text-primary mb-2">
                                    {devotional.scripture_reference}
                                </h3>
                                <p className="italic text-muted-foreground leading-relaxed">
                                    "{devotional.scripture_text}"
                                </p>
                            </div>

                            {/* Reflection */}
                            <div>
                                <h3 className="text-xl font-semibold mb-4">Reflection</h3>
                                <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed whitespace-pre-wrap">
                                    {devotional.reflection}
                                </div>
                            </div>

                            {/* Prayer */}
                            <div className="bg-muted/50 rounded-lg p-6">
                                <h3 className="text-xl font-semibold mb-4">Prayer</h3>
                                <p className="text-muted-foreground italic leading-relaxed whitespace-pre-wrap">
                                    {devotional.prayer}
                                </p>
                            </div>

                            {/* Author */}
                            <div className="border-t pt-4 text-sm text-muted-foreground">
                                Written by{' '}
                                <Link
                                    href={`/members/${devotional.author.id}`}
                                    className="font-medium text-primary hover:underline"
                                >
                                    {devotional.author.name}
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </MainLayout>
    );
}
