"use client"

import { useParams, useRouter } from "next/navigation"
import { mockEvents, mockVendorApplications, mockTravelShares } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, MapPin, Users, ArrowLeft, Share2, Video, CheckCircle2, Store, Bus, Home } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"

export default function EventDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [isRegistered, setIsRegistered] = useState(false)
  const event = mockEvents.find((e) => e.id === params.id)
  const vendorApplications = mockVendorApplications.filter((v) => v.eventId === params.id && v.status === "approved")
  const travelShares = mockTravelShares.filter((t) => t.eventId === params.id)

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Event not found</h1>
          <Button asChild>
            <Link href="/events">Back to Events</Link>
          </Button>
        </div>
      </div>
    )
  }

  const handleRegister = () => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    setIsRegistered(true)
  }

  const spotsLeft = event.maxAttendees ? event.maxAttendees - event.attendees : null

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        {/* Event Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <Badge>{event.type}</Badge>
                {event.isOnline && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Video className="h-3 w-3" />
                    Online
                  </Badge>
                )}
              </div>
              <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              {isRegistered ? (
                <Button disabled className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Registered
                </Button>
              ) : (
                <Button onClick={handleRegister} size="lg">
                  Register Now
                </Button>
              )}
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Event Details */}
            <Card>
              <CardContent className="pt-6 space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">
                        {new Date(event.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="font-medium">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">{event.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Attendees</p>
                      <p className="font-medium">
                        {event.attendees} registered
                        {spotsLeft && spotsLeft > 0 && (
                          <span className="text-sm text-muted-foreground ml-1">({spotsLeft} spots left)</span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                {event.isOnline && event.meetingLink && (
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm font-medium mb-2">Online Meeting Link</p>
                    <p className="text-sm text-muted-foreground">
                      Link will be shared with registered participants 24 hours before the event
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* About Event */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4">About This Event</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{event.description}</p>
              </CardContent>
            </Card>

            {(vendorApplications.length > 0 || travelShares.length > 0) && (
              <Card>
                <CardContent className="pt-6">
                  <Tabs defaultValue="vendors">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="vendors">
                        <Store className="h-4 w-4 mr-2" />
                        Vendors ({vendorApplications.length})
                      </TabsTrigger>
                      <TabsTrigger value="travel">
                        <Bus className="h-4 w-4 mr-2" />
                        Travel & Stay ({travelShares.length})
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="vendors" className="space-y-4 mt-4">
                      <div>
                        <h3 className="text-lg font-bold mb-2">Event Marketplace</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          UMC businesses offering products and services at this event
                        </p>
                      </div>
                      {vendorApplications.length > 0 ? (
                        <div className="space-y-3">
                          {vendorApplications.map((vendor) => (
                            <div key={vendor.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                  <h4 className="font-semibold mb-1">{vendor.businessName}</h4>
                                  <p className="text-sm text-muted-foreground mb-2">
                                    {vendor.boothPreference && `Location: ${vendor.boothPreference}`}
                                  </p>
                                  <div className="flex flex-wrap gap-1">
                                    {vendor.productsOffered.map((product) => (
                                      <Badge key={product} variant="secondary" className="text-xs">
                                        {product}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                                <Button variant="outline" size="sm" asChild>
                                  <Link href={`/marketplace/${vendor.businessId}`}>View Business</Link>
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-center text-muted-foreground py-8">No vendors registered yet</p>
                      )}
                      {user && (
                        <Button variant="outline" className="w-full mt-4 bg-transparent">
                          <Store className="h-4 w-4 mr-2" />
                          Apply as Vendor
                        </Button>
                      )}
                    </TabsContent>

                    <TabsContent value="travel" className="space-y-4 mt-4">
                      <div>
                        <h3 className="text-lg font-bold mb-2">Shared Transport & Accommodation</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Connect with fellow members for travel and lodging
                        </p>
                      </div>
                      {travelShares.length > 0 ? (
                        <div className="space-y-3">
                          {travelShares.map((share) => (
                            <div key={share.id} className="border rounded-lg p-4">
                              <div className="flex items-start gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                  {share.type === "transport" ? (
                                    <Bus className="h-5 w-5 text-primary" />
                                  ) : (
                                    <Home className="h-5 w-5 text-primary" />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <Badge variant="outline" className="text-xs">
                                      {share.type === "transport" ? "Transport" : "Accommodation"}
                                    </Badge>
                                    <span className="text-sm font-medium">
                                      {share.available}/{share.capacity} available
                                    </span>
                                  </div>
                                  <p className="font-semibold mb-1">
                                    {share.from}
                                    {share.to && ` → ${share.to}`}
                                  </p>
                                  <p className="text-sm text-muted-foreground mb-2">{share.description}</p>
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-sm">
                                      <Avatar className="h-6 w-6">
                                        <AvatarFallback className="text-xs">{share.offeredBy[0]}</AvatarFallback>
                                      </Avatar>
                                      <span className="text-muted-foreground">{share.offeredBy}</span>
                                    </div>
                                    {share.cost && (
                                      <Badge variant="secondary" className="text-xs">
                                        {share.cost}
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                                <Button size="sm" disabled={share.available === 0}>
                                  {share.available === 0 ? "Full" : "Request"}
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-center text-muted-foreground py-8">
                          No travel sharing options yet. Be the first to offer!
                        </p>
                      )}
                      {user && (
                        <Button variant="outline" className="w-full mt-4 bg-transparent">
                          Offer Transport or Accommodation
                        </Button>
                      )}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            )}

            {/* Attendees Preview */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4">Attendees ({event.attendees})</h2>
                <div className="flex -space-x-2 mb-4">
                  {[...Array(Math.min(10, event.attendees))].map((_, i) => (
                    <Avatar key={i} className="border-2 border-background">
                      <AvatarFallback>U{i + 1}</AvatarFallback>
                    </Avatar>
                  ))}
                  {event.attendees > 10 && (
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-muted border-2 border-background text-sm font-medium">
                      +{event.attendees - 10}
                    </div>
                  )}
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  View All Attendees
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Organizer */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-bold text-lg mb-4">Organized By</h3>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {event.organizer
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{event.organizer}</p>
                    <p className="text-sm text-muted-foreground">UMC Organization</p>
                  </div>
                </div>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href={`/members/${event.organizerId}`}>View Profile</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardContent className="pt-6 space-y-3">
                <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Calendar className="h-4 w-4 mr-2" />
                  Add to Calendar
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Event
                </Button>
              </CardContent>
            </Card>

            {/* Similar Events */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-bold text-lg mb-4">Similar Events</h3>
                <div className="space-y-3">
                  {mockEvents
                    .filter((e) => e.id !== event.id && e.type === event.type)
                    .slice(0, 2)
                    .map((similarEvent) => (
                      <Link
                        key={similarEvent.id}
                        href={`/events/${similarEvent.id}`}
                        className="block p-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <p className="font-medium text-sm mb-1">{similarEvent.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(similarEvent.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </Link>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
