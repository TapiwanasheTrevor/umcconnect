"use client"

import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Mail, Phone, MapPin, Briefcase, CheckCircle2, ArrowLeft, MessageSquare } from "lucide-react"
import Link from "next/link"

// Mock member data - in production this would come from an API
const mockMember = {
  id: "1",
  name: "Tendai Moyo",
  role: "Software Engineer",
  location: "Harare",
  conference: "Harare Conference",
  district: "Harare Central District",
  skills: ["Web Development", "Mobile Apps", "Cloud Computing", "UI/UX Design"],
  verified: true,
  email: "tendai.moyo@example.com",
  phone: "+263 77 123 4567",
  bio: "Passionate about using technology to empower the church community and create innovative solutions for local businesses. With over 8 years of experience in software development, I specialize in building web and mobile applications that make a difference.",
  businessName: "Faithful IT Solutions",
  businessId: "2",
}

export default function MemberDetailPage() {
  const params = useParams()
  const router = useRouter()
  const member = mockMember // In production, fetch based on params.id

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-6">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="text-2xl">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h1 className="text-3xl font-bold mb-1">{member.name}</h1>
                    <p className="text-lg text-muted-foreground flex items-center gap-2">
                      <Briefcase className="h-4 w-4" />
                      {member.role}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {member.verified && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </div>
                {member.bio && <p className="text-muted-foreground mt-3">{member.bio}</p>}
                <div className="flex gap-2 mt-4">
                  <Button>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline">Connect</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href={`mailto:${member.email}`} className="font-medium hover:text-primary">
                    {member.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href={`tel:${member.phone}`} className="font-medium hover:text-primary">
                    {member.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{member.location}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Church Information */}
          <Card>
            <CardHeader>
              <CardTitle>Church Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Conference</p>
                  <p className="font-medium">{member.conference}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">District</p>
                  <p className="font-medium">{member.district}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills & Expertise */}
          <Card>
            <CardHeader>
              <CardTitle>Skills & Expertise</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Business */}
          {member.businessName && (
            <Card>
              <CardHeader>
                <CardTitle>Business</CardTitle>
                <CardDescription>{member.businessName}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href={`/marketplace/${member.businessId}`}>View Business</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
