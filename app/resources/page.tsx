"use client"

import { useState } from "react"
import { ParticlesBackground } from "@/components/particles-background"
import { PageTitle } from "@/components/page-title"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, FileText, Video, Download, Search, Filter } from "lucide-react"
import Link from "next/link"

// Mock resource data
const resources = [
  {
    id: 1,
    title: "Library Study Guide",
    type: "guide",
    category: "study",
    description: "A comprehensive guide to effective study techniques and library resources.",
    downloadUrl: "#",
  },
  {
    id: 2,
    title: "Room Booking Tutorial",
    type: "video",
    category: "tutorial",
    description: "Learn how to book rooms and manage your reservations effectively.",
    downloadUrl: "#",
  },
  {
    id: 3,
    title: "Group Study Tips",
    type: "document",
    category: "study",
    description: "Tips and strategies for effective group study sessions.",
    downloadUrl: "#",
  },
  {
    id: 4,
    title: "Campus Map",
    type: "document",
    category: "campus",
    description: "Detailed map of the UOW campus with building information.",
    downloadUrl: "#",
  },
  {
    id: 5,
    title: "Library Resources Overview",
    type: "video",
    category: "library",
    description: "Overview of all available library resources and how to access them.",
    downloadUrl: "#",
  },
  {
    id: 6,
    title: "Research Database Guide",
    type: "guide",
    category: "research",
    description: "Guide to accessing and using UOW research databases.",
    downloadUrl: "#",
  },
]

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = activeCategory === "all" || resource.category === activeCategory

    return matchesSearch && matchesCategory
  })

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "guide":
        return <BookOpen className="h-6 w-6 text-blue-400" />
      case "video":
        return <Video className="h-6 w-6 text-blue-400" />
      case "document":
      default:
        return <FileText className="h-6 w-6 text-blue-400" />
    }
  }

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />

      <main className="relative pt-24 pb-16">
        <div className="container mx-auto px-4">
          <PageTitle title="Resources" description="Access study materials, guides, and helpful resources" />

          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
              <Input
                type="text"
                placeholder="Search resources..."
                className="pl-10 bg-[#0d2240] border-white/10 text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="text-white/70" />
              <span className="text-white/70">Filter:</span>
            </div>
            <Tabs defaultValue="all" className="w-auto" onValueChange={setActiveCategory}>
              <TabsList className="bg-[#0d2240]">
                <TabsTrigger value="all" className="data-[state=active]:bg-blue-600">
                  All
                </TabsTrigger>
                <TabsTrigger value="study" className="data-[state=active]:bg-blue-600">
                  Study
                </TabsTrigger>
                <TabsTrigger value="library" className="data-[state=active]:bg-blue-600">
                  Library
                </TabsTrigger>
                <TabsTrigger value="campus" className="data-[state=active]:bg-blue-600">
                  Campus
                </TabsTrigger>
                <TabsTrigger value="research" className="data-[state=active]:bg-blue-600">
                  Research
                </TabsTrigger>
                <TabsTrigger value="tutorial" className="data-[state=active]:bg-blue-600">
                  Tutorials
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <Card key={resource.id} className="bg-[#0d2240]/70 border-white/10 text-white">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-blue-900/50 p-3 rounded-full">{getResourceIcon(resource.type)}</div>
                    <div>
                      <CardTitle>{resource.title}</CardTitle>
                      <CardDescription className="text-white/70">
                        {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)} •{" "}
                        {resource.category.charAt(0).toUpperCase() + resource.category.slice(1)}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/80">{resource.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/10" asChild>
                      <Link href={resource.downloadUrl}>
                        <Download className="mr-2 h-4 w-4" /> Download Resource
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white/5 rounded-lg border border-white/10">
              <h3 className="text-white text-xl font-semibold mb-2">No resources found</h3>
              <p className="text-white/70 mb-6">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
