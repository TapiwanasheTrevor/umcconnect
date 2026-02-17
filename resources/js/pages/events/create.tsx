import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Checkbox } from '../../components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import InputError from '../../components/input-error';
import MainLayout from '../../layouts/main-layout';
import { store } from '@/routes/events';

interface CreateEventProps {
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

export default function CreateEvent({ auth, categories }: CreateEventProps) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        category: '',
        start_date: '',
        end_date: '',
        venue_name: '',
        venue_address: '',
        is_online: false,
        online_link: '',
        requires_registration: true,
        registration_deadline: '',
        max_attendees: '',
        registration_fee: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(store());
    };

    return (
        <MainLayout user={auth.user} title="Create Event">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-3xl">
                    <div className="mb-6">
                        <Link href="/events" className="text-primary hover:underline mb-4 inline-block">
                            ← Back to Events
                        </Link>
                        <h1 className="text-4xl font-bold mb-2">Create Event</h1>
                        <p className="text-muted-foreground text-lg">
                            Organize an event for the UMC community
                        </p>
                    </div>

                    <form onSubmit={submit}>
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Event Information</CardTitle>
                                    <CardDescription>Basic details about your event</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="title">Event Title *</Label>
                                        <Input
                                            id="title"
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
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
                                        <Label htmlFor="description">Description *</Label>
                                        <Textarea
                                            id="description"
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            rows={5}
                                            required
                                        />
                                        <InputError message={errors.description} />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Date & Time</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="start_date">Start Date & Time *</Label>
                                            <Input
                                                id="start_date"
                                                type="datetime-local"
                                                value={data.start_date}
                                                onChange={(e) => setData('start_date', e.target.value)}
                                                required
                                            />
                                            <InputError message={errors.start_date} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="end_date">End Date & Time *</Label>
                                            <Input
                                                id="end_date"
                                                type="datetime-local"
                                                value={data.end_date}
                                                onChange={(e) => setData('end_date', e.target.value)}
                                                required
                                            />
                                            <InputError message={errors.end_date} />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Location</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="is_online"
                                            checked={data.is_online}
                                            onCheckedChange={(checked) => setData('is_online', checked as boolean)}
                                        />
                                        <label htmlFor="is_online" className="text-sm font-medium cursor-pointer">
                                            This is an online event
                                        </label>
                                    </div>

                                    {data.is_online ? (
                                        <div className="space-y-2">
                                            <Label htmlFor="online_link">Online Meeting Link *</Label>
                                            <Input
                                                id="online_link"
                                                type="url"
                                                value={data.online_link}
                                                onChange={(e) => setData('online_link', e.target.value)}
                                                placeholder="https://..."
                                                required={data.is_online}
                                            />
                                            <InputError message={errors.online_link} />
                                        </div>
                                    ) : (
                                        <>
                                            <div className="space-y-2">
                                                <Label htmlFor="venue_name">Venue Name *</Label>
                                                <Input
                                                    id="venue_name"
                                                    value={data.venue_name}
                                                    onChange={(e) => setData('venue_name', e.target.value)}
                                                    required={!data.is_online}
                                                />
                                                <InputError message={errors.venue_name} />
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="venue_address">Venue Address</Label>
                                                <Textarea
                                                    id="venue_address"
                                                    value={data.venue_address}
                                                    onChange={(e) => setData('venue_address', e.target.value)}
                                                    rows={3}
                                                />
                                                <InputError message={errors.venue_address} />
                                            </div>
                                        </>
                                    )}
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Registration</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="requires_registration"
                                            checked={data.requires_registration}
                                            onCheckedChange={(checked) =>
                                                setData('requires_registration', checked as boolean)
                                            }
                                        />
                                        <label
                                            htmlFor="requires_registration"
                                            className="text-sm font-medium cursor-pointer"
                                        >
                                            Require registration for this event
                                        </label>
                                    </div>

                                    {data.requires_registration && (
                                        <>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="registration_deadline">Registration Deadline</Label>
                                                    <Input
                                                        id="registration_deadline"
                                                        type="datetime-local"
                                                        value={data.registration_deadline}
                                                        onChange={(e) =>
                                                            setData('registration_deadline', e.target.value)
                                                        }
                                                    />
                                                    <InputError message={errors.registration_deadline} />
                                                </div>

                                                <div className="space-y-2">
                                                    <Label htmlFor="max_attendees">Maximum Attendees</Label>
                                                    <Input
                                                        id="max_attendees"
                                                        type="number"
                                                        min="1"
                                                        value={data.max_attendees}
                                                        onChange={(e) => setData('max_attendees', e.target.value)}
                                                    />
                                                    <InputError message={errors.max_attendees} />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="registration_fee">Registration Fee ($)</Label>
                                                <Input
                                                    id="registration_fee"
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={data.registration_fee}
                                                    onChange={(e) => setData('registration_fee', e.target.value)}
                                                    placeholder="0.00"
                                                />
                                                <InputError message={errors.registration_fee} />
                                            </div>
                                        </>
                                    )}
                                </CardContent>
                            </Card>

                            <div className="flex gap-3">
                                <Button type="submit" disabled={processing} className="flex-1">
                                    {processing ? 'Creating...' : 'Create Event'}
                                </Button>
                                <Button type="button" variant="outline" asChild>
                                    <Link href="/events">Cancel</Link>
                                </Button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </MainLayout>
    );
}
