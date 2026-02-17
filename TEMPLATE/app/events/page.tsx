"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, Clock, Plus, Video } from "lucide-react"
import Link from "next/link"
import { mockEvents, eventTypes } from "@/lib/mock-data"
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function EventsPage() {
  const [selectedType, setSelectedType] = useState("All Types")
  const [view, setView] = useState<"list" | "calendar">("list")

  const filteredEvents = mockEvents.filter((event) => {
    return selectedType === "All Types" || event.type === selectedType
  })

  const eventsByMonth = filteredEvents.reduce(
    (acc, event) => {
      const month = new Date(event.date).toLocaleDateString("en-US", { year: "numeric", month: "long" })
      if (!acc[month]) acc[month] = []
      acc[month].push(event)
      return acc
    },
    {} as Record<string, typeof mockEvents>,
  )

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Events & Calendar</h1>
            <p className="text-muted-foreground text-lg">
              Stay connected with upcoming events, workshops, and networking opportunities
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/events/create">
              <Plus className="h-4 w-4 mr-2" />
              Create Event
            </Link>
          </Button>
        </div>

        {/* Tabs for List/Calendar View */}
        <Tabs value={view} onValueChange={(v) => setView(v as "list" | "calendar")} className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
            <TabsList>
              <TabsTrigger value="list">List View</TabsTrigger>
              <TabsTrigger value="calendar">Calendar View</TabsTrigger>
            </TabsList>

            <div className="flex gap-2">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button asChild variant="outline">
                <Link href="/events/my-events">My Events</Link>
              </Button>
            </div>
          </div>

          {/* List View */}
          <TabsContent value="list" className="space-y-6">
            {filteredEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-2">
                        <CardTitle className="text-2xl">{event.title}</CardTitle>
                        <Badge>{event.type}</Badge>
                        {event.isOnline && (
                          <Badge variant="secondary" className="flex items-center gap-1">
                            <Video className="h-3 w-3" />
                            Online
                          </Badge>
                        )}
                      </div>
                      <CardDescription className="text-base">{event.description.substring(0, 150)}...</CardDescription>
                    </div>
                    <Button asChild>
                      <Link href={`/events/${event.id}`}>View Details</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>
                        {new Date(event.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{event.attendees} attending</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Calendar View */}
          <TabsContent value="calendar" className="space-y-8">
            {Object.entries(eventsByMonth).map(([month, events]) => (
              <div key={month}>
                <h2 className="text-2xl font-bold mb-4">{month}</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {events.map((event) => (
                    <Card key={event.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <Badge>{event.type}</Badge>
                          {event.isOnline && (
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <Video className="h-3 w-3" />
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-lg">{event.title}</CardTitle>
                        <CardDescription className="text-sm">
                          {new Date(event.date).toLocaleDateString("en-US", {
                            weekday: "long",
                            day: "numeric",
                          })}{" "}
                          • {event.time}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span className="truncate">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          <span>{event.attendees} attending</span>
                        </div>
                        <Button asChild variant="outline" className="w-full bg-transparent">
                          <Link href={`/events/${event.id}`}>View Event</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
