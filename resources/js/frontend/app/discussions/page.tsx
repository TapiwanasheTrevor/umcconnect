"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, MessageSquare, Eye, Plus, Pin } from "lucide-react"
import Link from "next/link"
import { mockDiscussions, discussionCategories } from "@/lib/mock-data"
import { useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function DiscussionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Categories")

  const filteredDiscussions = mockDiscussions.filter((discussion) => {
    const matchesSearch =
      discussion.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      discussion.content.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All Categories" || discussion.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Separate pinned and regular discussions
  const pinnedDiscussions = filteredDiscussions.filter((d) => d.isPinned)
  const regularDiscussions = filteredDiscussions.filter((d) => !d.isPinned)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Community Discussions</h1>
            <p className="text-muted-foreground text-lg">Connect, share insights, and learn from fellow UMC members</p>
          </div>
          <Button asChild size="lg">
            <Link href="/discussions/create">
              <Plus className="h-4 w-4 mr-2" />
              Start Discussion
            </Link>
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search discussions..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {discussionCategories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Pinned Discussions */}
        {pinnedDiscussions.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Pin className="h-5 w-5" />
              Pinned Discussions
            </h2>
            <div className="space-y-4">
              {pinnedDiscussions.map((discussion) => (
                <Card key={discussion.id} className="hover:shadow-lg transition-shadow border-primary/50">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge>{discussion.category}</Badge>
                          <Badge variant="secondary" className="flex items-center gap-1">
                            <Pin className="h-3 w-3" />
                            Pinned
                          </Badge>
                        </div>
                        <Link href={`/discussions/${discussion.id}`}>
                          <CardTitle className="text-xl hover:text-primary transition-colors">
                            {discussion.title}
                          </CardTitle>
                        </Link>
                        <CardDescription className="mt-2">{discussion.content}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {discussion.author
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{discussion.author}</p>
                          <p className="text-xs text-muted-foreground">Last activity {discussion.lastActivity}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MessageSquare className="h-4 w-4" />
                          <span>{discussion.replies}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          <span>{discussion.views}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Regular Discussions */}
        <div className="space-y-4">
          {regularDiscussions.map((discussion) => (
            <Card key={discussion.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <Badge className="mb-2">{discussion.category}</Badge>
                    <Link href={`/discussions/${discussion.id}`}>
                      <CardTitle className="text-xl hover:text-primary transition-colors">{discussion.title}</CardTitle>
                    </Link>
                    <CardDescription className="mt-2">{discussion.content}</CardDescription>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {discussion.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">
                        {discussion.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{discussion.author}</p>
                      <p className="text-xs text-muted-foreground">Last activity {discussion.lastActivity}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      <span>{discussion.replies}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{discussion.views}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredDiscussions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No discussions found</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("All Categories")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
