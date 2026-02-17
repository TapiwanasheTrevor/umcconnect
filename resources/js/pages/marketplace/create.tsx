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
import { store } from '@/routes/marketplace';

interface CreateBusinessProps {
    auth: {
        user: {
            id: number;
            first_name: string;
            last_name: string;
            email: string;
        };
    };
    categories: string[];
    paymentMethods: string[];
}

export default function CreateBusiness({ auth, categories, paymentMethods }: CreateBusinessProps) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        category: '',
        phone: '',
        email: '',
        website: '',
        address: '',
        payment_methods: [] as string[],
        ethics_pledge: false,
    });

    const togglePaymentMethod = (method: string) => {
        setData(
            'payment_methods',
            data.payment_methods.includes(method)
                ? data.payment_methods.filter((m) => m !== method)
                : [...data.payment_methods, method]
        );
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(store());
    };

    return (
        <MainLayout user={auth.user} title="List Your Business">
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-3xl">
                    <div className="mb-6">
                        <Link href="/marketplace" className="text-primary hover:underline mb-4 inline-block">
                            ← Back to Marketplace
                        </Link>
                        <h1 className="text-4xl font-bold mb-2">List Your Business</h1>
                        <p className="text-muted-foreground text-lg">
                            Share your business with the UMC community
                        </p>
                    </div>

                    <form onSubmit={submit}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Business Information</CardTitle>
                                <CardDescription>
                                    Provide details about your business or service
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Business Name */}
                                <div className="space-y-2">
                                    <Label htmlFor="name">Business Name *</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Enter your business name"
                                        required
                                    />
                                    <InputError message={errors.name} />
                                </div>

                                {/* Category */}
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

                                {/* Description */}
                                <div className="space-y-2">
                                    <Label htmlFor="description">Description *</Label>
                                    <Textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        placeholder="Describe your business, products, or services"
                                        rows={5}
                                        required
                                    />
                                    <InputError message={errors.description} />
                                </div>

                                {/* Contact Information */}
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number *</Label>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            placeholder="+263..."
                                            required
                                        />
                                        <InputError message={errors.phone} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email (Optional)</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            placeholder="business@example.com"
                                        />
                                        <InputError message={errors.email} />
                                    </div>
                                </div>

                                {/* Website */}
                                <div className="space-y-2">
                                    <Label htmlFor="website">Website (Optional)</Label>
                                    <Input
                                        id="website"
                                        type="url"
                                        value={data.website}
                                        onChange={(e) => setData('website', e.target.value)}
                                        placeholder="https://..."
                                    />
                                    <InputError message={errors.website} />
                                </div>

                                {/* Address */}
                                <div className="space-y-2">
                                    <Label htmlFor="address">Physical Address *</Label>
                                    <Textarea
                                        id="address"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        placeholder="Enter your business address"
                                        rows={3}
                                        required
                                    />
                                    <InputError message={errors.address} />
                                </div>

                                {/* Payment Methods */}
                                <div className="space-y-3">
                                    <Label>Accepted Payment Methods</Label>
                                    <div className="space-y-2">
                                        {paymentMethods.map((method) => (
                                            <div key={method} className="flex items-center space-x-2">
                                                <Checkbox
                                                    id={`payment-${method}`}
                                                    checked={data.payment_methods.includes(method)}
                                                    onCheckedChange={() => togglePaymentMethod(method)}
                                                />
                                                <label
                                                    htmlFor={`payment-${method}`}
                                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                                >
                                                    {method}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                    <InputError message={errors.payment_methods} />
                                </div>

                                {/* Ethics Pledge */}
                                <div className="border rounded-lg p-4 bg-muted/50 space-y-3">
                                    <h3 className="font-semibold">UMC Business Ethics Pledge</h3>
                                    <p className="text-sm text-muted-foreground">
                                        By listing your business on UMC Connect, you pledge to:
                                    </p>
                                    <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                                        <li>Conduct business with honesty and integrity</li>
                                        <li>Treat all customers fairly and with respect</li>
                                        <li>Provide quality products and services</li>
                                        <li>Honor your commitments and agreements</li>
                                        <li>Uphold Christian values in your business practices</li>
                                    </ul>

                                    <div className="flex items-start space-x-2 pt-2">
                                        <Checkbox
                                            id="ethics_pledge"
                                            checked={data.ethics_pledge}
                                            onCheckedChange={(checked) =>
                                                setData('ethics_pledge', checked as boolean)
                                            }
                                            required
                                        />
                                        <label
                                            htmlFor="ethics_pledge"
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                        >
                                            I agree to uphold these ethical standards *
                                        </label>
                                    </div>
                                    <InputError message={errors.ethics_pledge} />
                                </div>

                                {/* Submit Buttons */}
                                <div className="flex gap-3 pt-4">
                                    <Button type="submit" disabled={processing} className="flex-1">
                                        {processing ? 'Creating...' : 'List Business'}
                                    </Button>
                                    <Button type="button" variant="outline" asChild>
                                        <Link href="/marketplace">Cancel</Link>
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
