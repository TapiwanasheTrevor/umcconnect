"use client"

import { useParams, useRouter } from "next/navigation"
import { mockBusinesses, mockBusinessTestimonies } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  Heart,
  CheckCircle2,
  ArrowLeft,
  MessageSquare,
  Share2,
  Church,
  Wallet,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function BusinessDetailPage() {
  const params = useParams()
  const router = useRouter()
  const business = mockBusinesses.find((b) => b.id === params.id)
  const testimonies = mockBusinessTestimonies.filter((t) => t.businessId === params.id)

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Business not found</h1>
          <Button asChild>
            <Link href="/marketplace">Back to Marketplace</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        {/* Business Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold">{business.name}</h1>
                {business.verified && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </Badge>
                )}
                {business.ethicsPledgeSigned && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    Ethics Pledge
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <Badge variant="outline">{business.category}</Badge>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {business.location}
                </div>
                {business.churchUnit && (
                  <div className="flex items-center gap-1">
                    <Church className="h-4 w-4" />
                    {business.churchUnit}
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button>
                <MessageSquare className="h-4 w-4 mr-2" />
                Contact
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Heart className="h-5 w-5 fill-primary text-primary" />
                <span className="font-medium text-lg">{business.testimonyScore}</span>
              </div>
              <span className="text-muted-foreground">Testimony Score</span>
            </div>
            <span className="text-muted-foreground">({business.testimonies} testimonies)</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Images */}
            <Card>
              <CardContent className="p-0">
                <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
                  <Image
                    src={business.images[0] || "/placeholder.svg"}
                    alt={business.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </CardContent>
            </Card>

            {/* About */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4">About</h2>
                <p className="text-muted-foreground leading-relaxed">{business.description}</p>
              </CardContent>
            </Card>

            {/* Services */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4">Services</h2>
                <div className="flex flex-wrap gap-2">
                  {business.services.map((service) => (
                    <Badge key={service} variant="secondary">
                      {service}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4">Member Testimonies</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Honest feedback from fellow UMC members who have experienced this business
                </p>
                <div className="space-y-6">
                  {testimonies.length > 0 ? (
                    testimonies.map((testimony) => (
                      <div key={testimony.id} className="border-b pb-6 last:border-0">
                        <div className="flex items-start gap-4">
                          <Avatar>
                            <AvatarFallback>{testimony.authorName[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{testimony.authorName}</span>
                              {testimony.verified && (
                                <Badge variant="secondary" className="text-xs">
                                  <CheckCircle2 className="h-3 w-3 mr-1" />
                                  Verified Purchase
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                <Heart className="h-4 w-4 fill-primary text-primary" />
                                <span className="text-sm font-medium">{testimony.score}/5</span>
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {new Date(testimony.date).toLocaleDateString()}
                              </span>
                            </div>
                            <h4 className="font-semibold mb-2">{testimony.title}</h4>
                            <p className="text-sm text-muted-foreground mb-3">{testimony.content}</p>
                            <Button variant="ghost" size="sm" className="text-muted-foreground">
                              Helpful ({testimony.helpful})
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-muted-foreground py-8">
                      No testimonies yet. Be the first to share your experience!
                    </p>
                  )}
                  <Button variant="outline" className="w-full bg-transparent">
                    Share Your Testimony
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <Card>
              <CardContent className="pt-6 space-y-4">
                <h3 className="font-bold text-lg mb-4">Contact Information</h3>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a href={`tel:${business.phone}`} className="font-medium hover:text-primary">
                      {business.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href={`mailto:${business.email}`} className="font-medium hover:text-primary break-all">
                      {business.email}
                    </a>
                  </div>
                </div>

                {business.website && (
                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Website</p>
                      <a
                        href={`https://${business.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium hover:text-primary break-all"
                      >
                        {business.website}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium">{business.address}</p>
                  </div>
                </div>

                {business.hours && (
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Hours</p>
                      <p className="font-medium">{business.hours}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {business.mobileMoneyAccepted && business.mobileMoneyAccepted.length > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Wallet className="h-5 w-5" />
                    Payment Options
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {business.mobileMoneyAccepted.map((method) => (
                      <Badge key={method} variant="secondary">
                        {method}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Business Owner */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-bold text-lg mb-4">Business Owner</h3>
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {business.ownerName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{business.ownerName}</p>
                    <p className="text-sm text-muted-foreground">UMC Member</p>
                  </div>
                </div>
                <Button asChild variant="outline" className="w-full mt-4 bg-transparent">
                  <Link href={`/members/${business.ownerId}`}>View Profile</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
