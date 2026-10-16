"use client"
import { Code, GitBranch, Bug, Users, BookOpen, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SearchBar } from "@/components/search-bar"
import { FloatingChatbot } from "@/components/floating-chatbot"

const tiles = [
  {
    title: "Your Apps",
    icon: Code,
    count: 12,
    description: "Active applications and services",
    color: "bg-blue-500",
  },
  {
    title: "Your CI Pipelines",
    icon: GitBranch,
    count: 8,
    description: "Build and deployment pipelines",
    color: "bg-green-500",
  },
  {
    title: "Your Open Bugs (OOSLA)",
    icon: Bug,
    count: 23,
    description: "Outstanding issues and bugs",
    color: "bg-red-500",
  },
  {
    title: "Your Team",
    icon: Users,
    count: 15,
    description: "Team members and collaborators",
    color: "bg-purple-500",
  },
  {
    title: "Your Stories & Tasks",
    icon: BookOpen,
    count: 34,
    description: "Active stories and tasks",
    color: "bg-orange-500",
  },
  {
    title: "Your Sandbox",
    icon: Zap,
    count: 6,
    description: "Environments, APIs, Dependencies etc.",
    color: "bg-yellow-500",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-black">Welcome to </span>
            <span className="text-blue-600">DevHub!</span>
          </h1>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <SearchBar />
        </div>

        {/* Tiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tiles.map((tile, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                <div className={`p-2 rounded-lg ${tile.color} text-white mr-3`}>
                  <tile.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{tile.title}</CardTitle>
                  <p className="text-sm text-gray-600">{tile.description}</p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">{tile.count}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Quick Access</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {["JIRA", "Confluence", "BitBucket", "GitHub", "Stack Overflow", "API Docs"].map((platform) => (
              <div
                key={platform}
                className="bg-white px-4 py-2 rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer"
              >
                <span className="text-gray-700 font-medium">{platform}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FloatingChatbot />
    </div>
  )
}
