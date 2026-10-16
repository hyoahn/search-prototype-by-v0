"use client"

import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { MessageCircle, ExternalLink, Home, ChevronDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SearchBar } from "@/components/search-bar"
import { FloatingChatbot } from "@/components/floating-chatbot"
import { FeedbackButtons } from "@/components/feedback-buttons"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"

const mockSearchResults = [
  {
    title: "How to Deploy React Applications to Production",
    snippet: "Complete guide for deploying React applications with best practices for production environments...",
    source: "Stack Overflow",
    url: "#",
    type: "Documentation",
  },
  {
    title: "React Deployment Pipeline Configuration",
    snippet: "CI/CD pipeline setup for React applications using GitHub Actions and automated deployment...",
    source: "GitHub",
    url: "#",
    type: "Repository",
  },
  {
    title: "Troubleshooting React Build Issues",
    snippet: "Common React build problems and their solutions, including memory issues and dependency conflicts...",
    source: "Confluence",
    url: "#",
    type: "Wiki",
  },
  {
    title: "React Production Optimization Guide",
    snippet: "Performance optimization techniques for React applications in production environments...",
    source: "API Docs",
    url: "#",
    type: "Documentation",
  },
]

const alternateResults = [
  { text: "React deployment best practices", match: 94 },
  { text: "Production build optimization", match: 87 },
  { text: "CI/CD for React applications", match: 91 },
]

function SearchResults() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const query = searchParams.get("q") || ""
  const [aiSummaryFeedback, setAiSummaryFeedback] = useState<"up" | "down" | null>(null)
  const [isChatbotOpen, setIsChatbotOpen] = useState(false)
  const [selectedSources, setSelectedSources] = useState<string[]>([])

  const availableSources = [
    "Stack Overflow",
    "GitHub",
    "Confluence",
    "API Docs",
    "JIRA",
    "BitBucket",
    "SRE Docs",
    "Support Tickets",
  ]

  const filteredResults =
    selectedSources.length > 0
      ? mockSearchResults.filter((result) => selectedSources.includes(result.source))
      : mockSearchResults

  const handleSourceToggle = (source: string) => {
    setSelectedSources((prev) => (prev.includes(source) ? prev.filter((s) => s !== source) : [...prev, source]))
  }

  const clearAllSources = () => {
    setSelectedSources([])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Back to Home */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" onClick={() => router.push("/")} className="flex items-center gap-2">
            <Home className="h-4 w-4" />
            Back to Home
          </Button>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar />
        </div>

        {/* AI Summary Section */}
        <Card className="mb-8 border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-blue-900">AI Summary</CardTitle>
              <FeedbackButtons onFeedback={(type) => setAiSummaryFeedback(type)} currentFeedback={aiSummaryFeedback} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose text-gray-700 mb-4">
              <p>
                Based on your search for "<strong>{query}</strong>", here's what I found:
              </p>
              <p>
                React application deployment involves several key steps including building the production bundle,
                configuring environment variables, setting up CI/CD pipelines, and choosing the right hosting platform.
                Popular deployment options include Vercel, Netlify, and AWS, each offering different benefits for React
                applications.
              </p>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Sources:</h4>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="outline">Stack Overflow (15 results)</Badge>
                <Badge variant="outline">GitHub (8 results)</Badge>
                <Badge variant="outline">Confluence (12 results)</Badge>
                <Badge variant="outline">API Docs (5 results)</Badge>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Are you looking for:</h4>
              <div className="flex flex-wrap gap-2">
                {alternateResults.map((result, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="cursor-pointer hover:bg-blue-100 flex items-center gap-1"
                  >
                    {result.text}
                    <span className="text-xs text-green-600 font-medium">{result.match}%</span>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={() => setIsChatbotOpen(true)}>
                <MessageCircle className="h-4 w-4 mr-2" />
                Ask a Follow-up
              </Button>
              <div className="text-sm text-gray-600">AI-powered summary from multiple sources</div>
            </div>
          </CardContent>
        </Card>

        {/* Source Filter Dropdown */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Filter by Source</h3>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                      {selectedSources.length > 0 ? `Sources (${selectedSources.length})` : "Sources"}
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56">
                    <DropdownMenuLabel>Select Sources</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {availableSources.map((source) => (
                      <DropdownMenuCheckboxItem
                        key={source}
                        checked={selectedSources.includes(source)}
                        onCheckedChange={() => handleSourceToggle(source)}
                      >
                        {source}
                      </DropdownMenuCheckboxItem>
                    ))}
                    {selectedSources.length > 0 && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuCheckboxItem
                          onSelect={clearAllSources}
                          className="text-blue-600 focus:text-blue-600"
                        >
                          Clear All
                        </DropdownMenuCheckboxItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            {selectedSources.length > 0 && (
              <div className="mt-3">
                <div className="flex flex-wrap gap-2">
                  {selectedSources.map((source) => (
                    <Badge
                      key={source}
                      variant="default"
                      className="cursor-pointer"
                      onClick={() => handleSourceToggle(source)}
                    >
                      {source} ✓
                    </Badge>
                  ))}
                </div>
                <div className="mt-2 text-sm text-gray-600">Showing results from: {selectedSources.join(", ")}</div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Search Results */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Search Results ({filteredResults.length})</h2>

          {filteredResults.map((result, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-blue-600 hover:text-blue-800 cursor-pointer mb-1">
                      {result.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{result.source}</Badge>
                      <Badge variant="outline">{result.type}</Badge>
                    </div>
                    <p className="text-gray-600 mb-3">{result.snippet}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-gray-400 ml-4 flex-shrink-0" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline">Load More Results</Button>
        </div>
      </div>

      <FloatingChatbot searchContext={{ query, aiSummary: true }} isOpen={isChatbotOpen} onToggle={setIsChatbotOpen} />
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchResults />
    </Suspense>
  )
}
