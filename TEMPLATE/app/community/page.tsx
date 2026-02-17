import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Heart, MessageSquare, BookOpen, Users, Eye } from "lucide-react"
import Link from "next/link"
import { mockDevotionals } from "@/lib/mock-data"

const mockPrayerRequests = [
  {
    id: 1,
    author: "Tendai M.",
    request: "Please pray for my new business venture launching next week",
    prayers: 24,
    date: "2 hours ago",
  },
  {
    id: 2,
    author: "Rudo N.",
    request: "Seeking guidance for an important business decision",
    prayers: 18,
    date: "5 hours ago",
  },
  {
    id: 3,
    author: "Farai C.",
    request: "Thanksgiving for a successful contract signing",
    prayers: 32,
    date: "1 day ago",
  },
]

const mockTestimonies = [
  {
    id: 1,
    author: "Chipo Madziva",
    title: "God's Provision in Business",
    content:
      "After months of struggling, I trusted God with my business finances. Within weeks, three major clients came through...",
    likes: 45,
    comments: 12,
  },
  {
    id: 2,
    author: "Tapiwa Sibanda",
    title: "From Unemployment to Entrepreneur",
    content:
      "Lost my job during the pandemic, but God opened doors I never imagined. Now running a successful construction company...",
    likes: 67,
    comments: 23,
  },
]

const mockDiscussions = [
  {
    id: 1,
    title: "Best practices for ethical business in Zimbabwe",
    author: "Nyasha M.",
    replies: 15,
    lastActivity: "30 min ago",
    category: "Business Ethics",
  },
  {
    id: 2,
    title: "How to balance faith and profit?",
    author: "Kudzi T.",
    replies: 28,
    lastActivity: "2 hours ago",
    category: "Faith & Business",
  },
]

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Faith & Community Hub</h1>
          <p className="text-muted-foreground text-lg">Grow spiritually while building your business</p>
        </div>

        <Tabs defaultValue="devotions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
            <TabsTrigger value="devotions">Devotions</TabsTrigger>
            <TabsTrigger value="prayer">Prayer Requests</TabsTrigger>
            <TabsTrigger value="testimonies">Testimonies</TabsTrigger>
            <TabsTrigger value="discussions">Discussions</TabsTrigger>
          </TabsList>

          <TabsContent value="devotions" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Daily Devotions</h2>
              <Button>Submit Devotion</Button>
            </div>
            {mockDevotionals.map((devotion) => (
              <Card key={devotion.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{devotion.category}</Badge>
                      </div>
                      <CardTitle className="text-xl mb-2">{devotion.title}</CardTitle>
                      <CardDescription>
                        By {devotion.author} • {new Date(devotion.date).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                    <p className="text-sm font-medium text-muted-foreground italic">{devotion.scripture}</p>
                  </div>
                  <p className="text-muted-foreground line-clamp-3">{devotion.content}</p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {devotion.views}
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        {devotion.likes}
                      </div>
                    </div>
                    <Button variant="outline" asChild>
                      <Link href={`/community/devotionals/${devotion.id}`}>Read More</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Prayer Requests Tab */}
          <TabsContent value="prayer" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Prayer Requests</h2>
              <Button>Share Request</Button>
            </div>
            {mockPrayerRequests.map((prayer) => (
              <Card key={prayer.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarFallback>{prayer.author[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium">{prayer.author}</span>
                        <span className="text-sm text-muted-foreground">{prayer.date}</span>
                      </div>
                      <p className="mb-4">{prayer.request}</p>
                      <Button variant="outline" size="sm">
                        <Heart className="h-4 w-4 mr-2" />
                        Praying ({prayer.prayers})
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Testimonies Tab */}
          <TabsContent value="testimonies" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Testimonies</h2>
              <Button>Share Testimony</Button>
            </div>
            {mockTestimonies.map((testimony) => (
              <Card key={testimony.id}>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback>{testimony.author[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <CardTitle className="text-xl">{testimony.title}</CardTitle>
                      <CardDescription>By {testimony.author}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{testimony.content}</p>
                  <div className="flex items-center gap-4 pt-2">
                    <Button variant="ghost" size="sm">
                      <Heart className="h-4 w-4 mr-2" />
                      {testimony.likes}
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      {testimony.comments}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Discussions Tab */}
          <TabsContent value="discussions" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Community Discussions</h2>
              <Button asChild>
                <Link href="/discussions/create">Start Discussion</Link>
              </Button>
            </div>
            {mockDiscussions.map((discussion) => (
              <Card key={discussion.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <Link href={`/discussions/${discussion.id}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{discussion.category}</Badge>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{discussion.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Started by {discussion.author}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-4 w-4" />
                            {discussion.replies} replies
                          </span>
                          <span>•</span>
                          <span>{discussion.lastActivity}</span>
                        </div>
                      </div>
                      <Users className="h-6 w-6 text-muted-foreground" />
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
