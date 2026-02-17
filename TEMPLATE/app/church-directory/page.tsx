import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockChurchHierarchy } from "@/lib/mock-data"
import { Church, Users } from "lucide-react"

export default function ChurchDirectoryPage() {
  const conferences = mockChurchHierarchy.filter((unit) => unit.type === "Conference")
  const districts = mockChurchHierarchy.filter((unit) => unit.type === "District")
  const circuits = mockChurchHierarchy.filter((unit) => unit.type === "Circuit")

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Church Directory</h1>
          <p className="text-muted-foreground text-lg">Explore the UMC Zimbabwe organizational structure</p>
        </div>

        {/* Conference Level */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Church className="h-6 w-6 text-primary" />
            Conference
          </h2>
          <div className="grid gap-4">
            {conferences.map((conference) => (
              <Card key={conference.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{conference.name}</CardTitle>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {conference.members.toLocaleString()} members
                    </Badge>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* District Level */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Church className="h-6 w-6 text-primary" />
            Districts
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {districts.map((district) => (
              <Card key={district.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{district.name}</CardTitle>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {district.members.toLocaleString()}
                    </Badge>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Circuit Level */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Church className="h-6 w-6 text-primary" />
            Circuits
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {circuits.map((circuit) => (
              <Card key={circuit.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{circuit.name}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{circuit.members.toLocaleString()} members</span>
                  </div>
                  {circuit.parentId && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Part of {districts.find((d) => d.id === circuit.parentId)?.name}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Info Card */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <h3 className="font-bold text-lg mb-2">About UMC Structure</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The United Methodist Church in Zimbabwe follows a connectional structure with four organizational levels:
              Conference (national), District (regional), Circuit (local area), and Society (individual congregation).
              This structure enables effective ministry coordination and mutual support across the entire church.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
