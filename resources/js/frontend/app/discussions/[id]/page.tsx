"use client"

import type React from "react"

import { useParams, useRouter } from "next/navigation"
import { mockDiscussions, mockReplies } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, MessageSquare, Eye, ThumbsUp, Share2 } from "lucide-react"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"

export default function DiscussionDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [replyText, setReplyText] = useState("")
  const discussion = mockDiscussions.find((d) => d.id === params.id)

  if (!discussion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Discussion not found</h1>
          <Button onClick={() => router.back()}>Back to Discussions</Button>
        </div>
      </div>
    )
  }

  const discussionReplies = mockReplies.filter((r) => r.discussionId === discussion.id)

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault()
    if (!replyText.trim() || !user) return

    // Mock submit - in production this would call an API
    console.log("[v0] Submitting reply:", replyText)
    setReplyText("")
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Discussions
        </Button>

        {/* Discussion */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <Badge>{discussion.category}</Badge>
              {discussion.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="text-3xl font-bold mb-4">{discussion.title}</h1>

            <div className="flex items-center gap-4 mb-6">
              <Avatar>
                <AvatarFallback>
                  {discussion.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{discussion.author}</p>
                <p className="text-sm text-muted-foreground">Posted {discussion.lastActivity}</p>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6 whitespace-pre-line">{discussion.content}</p>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MessageSquare className="h-4 w-4" />
                  <span>{discussion.replies} replies</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{discussion.views} views</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm">
                  <ThumbsUp className="h-4 w-4 mr-2" />
                  Like
                </Button>
                <Button variant="ghost" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Replies */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4">Replies ({discussionReplies.length})</h2>
          <div className="space-y-4">
            {discussionReplies.map((reply) => (
              <Card key={reply.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarFallback>
                        {reply.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-medium">{reply.author}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(reply.timestamp).toLocaleString("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "numeric",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-3">{reply.content}</p>
                      <Button variant="ghost" size="sm">
                        <ThumbsUp className="h-4 w-4 mr-2" />
                        {reply.likes}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reply Form */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Add Your Reply</h3>
            {user ? (
              <form onSubmit={handleSubmitReply} className="space-y-4">
                <Textarea
                  placeholder="Share your thoughts..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={4}
                />
                <Button type="submit">Post Reply</Button>
              </form>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">You need to be logged in to reply</p>
                <Button onClick={() => router.push("/auth/login")}>Sign In</Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
