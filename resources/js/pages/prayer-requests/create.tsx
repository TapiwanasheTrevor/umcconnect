import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Checkbox } from '../../components/ui/checkbox';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import MainLayout from '../../layouts/main-layout';

interface Props {
    auth: { user: { id: number; first_name: string; last_name: string; email: string } };
    categories: string[];
}

export default function CreatePrayerRequest({ auth, categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        request: '',
        category: '',
        is_anonymous: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/prayer-requests');
    };

    return (
        <MainLayout user={auth.user} title="New Prayer Request">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-2xl">
                    <div className="mb-6">
                        <Link href="/prayer-requests" className="text-primary hover:underline mb-4 inline-block">
                            ← Back to Prayer Requests
                        </Link>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-2xl">Share Your Prayer Request</CardTitle>
                            <p className="text-muted-foreground">
                                Your church family is here to support you in prayer.
                            </p>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Title</Label>
                                    <Input
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        placeholder="Brief title for your prayer request"
                                        required
                                    />
                                    {errors.title && (
                                        <p className="text-sm text-destructive">{errors.title}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="category">Category</Label>
                                    <Select
                                        value={data.category}
                                        onValueChange={(value) => setData('category', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((cat) => (
                                                <SelectItem key={cat} value={cat}>
                                                    {cat}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.category && (
                                        <p className="text-sm text-destructive">{errors.category}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="request">Your Prayer Request</Label>
                                    <Textarea
                                        id="request"
                                        value={data.request}
                                        onChange={(e) => setData('request', e.target.value)}
                                        placeholder="Share what you need prayer for..."
                                        rows={6}
                                        required
                                    />
                                    {errors.request && (
                                        <p className="text-sm text-destructive">{errors.request}</p>
                                    )}
                                </div>

                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="is_anonymous"
                                        checked={data.is_anonymous}
                                        onCheckedChange={(checked) =>
                                            setData('is_anonymous', checked as boolean)
                                        }
                                    />
                                    <Label htmlFor="is_anonymous" className="text-sm">
                                        Post anonymously (your name will not be shown)
                                    </Label>
                                </div>

                                <Button type="submit" disabled={processing} className="w-full">
                                    {processing ? 'Submitting...' : 'Submit Prayer Request'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </MainLayout>
    );
}
