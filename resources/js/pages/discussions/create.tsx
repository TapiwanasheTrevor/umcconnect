import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import InputError from '../../components/input-error';
import MainLayout from '../../layouts/main-layout';
import { store } from '@/routes/discussions';

interface CreateDiscussionProps {
    auth: {
        user: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        };
    };
    categories: string[];
}

export default function CreateDiscussion({ auth, categories }: CreateDiscussionProps) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        content: '',
        category: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(store());
    };

    return (
        <MainLayout user={auth.user} title="Start Discussion">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-3xl">
                    <div className="mb-6">
                        <Link href="/discussions" className="text-primary hover:underline mb-4 inline-block">
                            ← Back to Discussions
                        </Link>
                        <h1 className="text-4xl font-bold mb-2">Start a Discussion</h1>
                        <p className="text-muted-foreground text-lg">
                            Share your thoughts with the community
                        </p>
                    </div>

                    <form onSubmit={submit}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Discussion Details</CardTitle>
                                <CardDescription>
                                    Create a meaningful topic for community engagement
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Title *</Label>
                                    <Input
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        placeholder="What do you want to discuss?"
                                        required
                                    />
                                    <InputError message={errors.title} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="category">Category *</Label>
                                    <Select
                                        value={data.category}
                                        onValueChange={(value) => setData('category', value)}
                                        required
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((category) => (
                                                <SelectItem key={category} value={category}>
                                                    {category}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.category} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="content">Content *</Label>
                                    <Textarea
                                        id="content"
                                        value={data.content}
                                        onChange={(e) => setData('content', e.target.value)}
                                        placeholder="Share your thoughts, questions, or insights..."
                                        rows={10}
                                        required
                                    />
                                    <InputError message={errors.content} />
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <Button type="submit" disabled={processing} className="flex-1">
                                        {processing ? 'Creating...' : 'Start Discussion'}
                                    </Button>
                                    <Button type="button" variant="outline" asChild>
                                        <Link href="/discussions">Cancel</Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </form>
                </div>
            </div>
        </MainLayout>
    );
}
