"use client"

import { useParams, useRouter } from "next/navigation"
import { mockDevotionals } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowLeft, Heart, Share2, BookOpen, Eye } from "lucide-react"

export default function DevotionalDetailPage() {
  const params = useParams()
  const router = useRouter()
  const devotional = mockDevotionals.find((d) => d.id === params.id)

  if (!devotional) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Devotional not found</h1>
          <Button onClick={() => router.back()}>Go Back</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Community
        </Button>

        <Card>
          <CardContent className="pt-8 space-y-6">
            {/* Header */}
            <div>
              <Badge variant="outline" className="mb-4">
                {devotional.category}
              </Badge>
              <h1 className="text-4xl font-bold mb-4">{devotional.title}</h1>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback>{devotional.author[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{devotional.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(devotional.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {devotional.views}
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    {devotional.likes}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-6" />

            {/* Scripture */}
            <div className="bg-primary/5 p-6 rounded-lg border-l-4 border-primary">
              <div className="flex items-start gap-3">
                <BookOpen className="h-5 w-5 text-primary mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-2">Today's Scripture</p>
                  <p className="text-muted-foreground italic">{devotional.scripture}</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold mb-4">Devotion</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{devotional.content}</p>
            </div>

            {/* Reflection */}
            <div className="bg-muted/50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Reflection Questions</h3>
              <p className="text-muted-foreground leading-relaxed">{devotional.reflection}</p>
            </div>

            {/* Prayer */}
            <div className="bg-primary/5 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Prayer</h3>
              <p className="text-muted-foreground leading-relaxed italic">{devotional.prayer}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t">
              <Button variant="outline" className="flex-1 bg-transparent">
                <Heart className="h-4 w-4 mr-2" />
                Like ({devotional.likes})
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
