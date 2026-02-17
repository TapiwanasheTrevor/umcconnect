import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, MapPin, Briefcase } from "lucide-react"
import Link from "next/link"

const mockMembers = [
  {
    id: 1,
    name: "Tendai Moyo",
    role: "Software Engineer",
    location: "Harare",
    conference: "Harare Conference",
    skills: ["Web Development", "Mobile Apps", "Cloud Computing"],
    verified: true,
  },
  {
    id: 2,
    name: "Rudo Ncube",
    role: "Business Consultant",
    location: "Bulawayo",
    conference: "Bulawayo Conference",
    skills: ["Strategy", "Marketing", "Finance"],
    verified: true,
  },
  {
    id: 3,
    name: "Farai Chikwanha",
    role: "Graphic Designer",
    location: "Mutare",
    conference: "Mutare Conference",
    skills: ["Branding", "UI/UX", "Print Design"],
    verified: false,
  },
  {
    id: 4,
    name: "Chipo Madziva",
    role: "Accountant",
    location: "Gweru",
    conference: "Harare Conference",
    skills: ["Bookkeeping", "Tax", "Auditing"],
    verified: true,
  },
  {
    id: 5,
    name: "Tapiwa Sibanda",
    role: "Civil Engineer",
    location: "Masvingo",
    conference: "Masvingo Conference",
    skills: ["Construction", "Project Management", "Surveying"],
    verified: true,
  },
  {
    id: 6,
    name: "Nyasha Mutasa",
    role: "Teacher & Tutor",
    location: "Harare",
    conference: "Harare Conference",
    skills: ["Mathematics", "Science", "Mentorship"],
    verified: false,
  },
]

export default function MembersPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Member Directory</h1>
          <p className="text-muted-foreground text-lg">Connect with verified UMC members across Zimbabwe</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search members by name, role, or skills..." className="pl-10" />
          </div>
          <Button variant="outline">Filter by Conference</Button>
          <Button variant="outline">Filter by Skills</Button>
        </div>

        {/* Members Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockMembers.map((member) => (
            <Card key={member.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="text-lg">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-xl">{member.name}</CardTitle>
                      {member.verified && (
                        <Badge variant="secondary" className="ml-2">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <Briefcase className="h-3 w-3" />
                      {member.role}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {member.location} • {member.conference}
                </div>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <Button asChild className="w-full bg-transparent" variant="outline">
                  <Link href={`/members/${member.id}`}>View Profile</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
