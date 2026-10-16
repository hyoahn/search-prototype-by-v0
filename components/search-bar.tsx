"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Search, Info, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const searchSuggestions = [
  { text: "How to deploy React app", type: "Popular", source: "Stack Overflow", match: 95 },
  { text: "API documentation for user service", type: "Relevant", source: "API Docs", match: 88 },
  { text: "JIRA ticket status update", type: "Context", source: "JIRA", match: 92 },
  { text: "Git merge conflict resolution", type: "Popular", source: "GitHub", match: 87 },
  { text: "Database connection issues", type: "Relevant", source: "Support Tickets", match: 91 },
  { text: "React component testing best practices", type: "Popular", source: "Stack Overflow", match: 89 },
  { text: "CI/CD pipeline configuration guide", type: "Relevant", source: "Confluence", match: 85 },
  { text: "Docker container deployment", type: "Context", source: "GitHub", match: 93 },
  { text: "API rate limiting implementation", type: "Relevant", source: "API Docs", match: 86 },
  { text: "Kubernetes cluster setup", type: "Popular", source: "SRE Docs", match: 84 },
  { text: "Authentication service integration", type: "Context", source: "Internal Directory", match: 90 },
  { text: "Performance monitoring setup", type: "Relevant", source: "SRE Docs", match: 82 },
]

const searchTips = [
  'Use specific keywords: "React deployment error"',
  'Include platform names: "JIRA ticket creation"',
  'Ask questions: "How to configure CI pipeline?"',
  'Use quotes for exact phrases: "database connection timeout"',
  'Try natural language: "How do I fix build errors?"',
  "Sources: JIRA, Confluence, BitBucket, GitHub, Stack Overflow, API Docs, SRE Docs, Support Tickets, Internal Directory",
]

export function SearchBar() {
  const [query, setQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showTips, setShowTips] = useState(false)
  const [tipsTimeout, setTipsTimeout] = useState<NodeJS.Timeout | null>(null)
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSearch = (searchQuery?: string) => {
    const finalQuery = searchQuery || query
    if (finalQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(finalQuery)}`)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
        setShowTips(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleTipsMouseEnter = () => {
    if (tipsTimeout) clearTimeout(tipsTimeout)
    setShowTips(true)
  }

  const handleTipsMouseLeave = () => {
    const timeout = setTimeout(() => setShowTips(false), 300)
    setTipsTimeout(timeout)
  }

  return (
    <div className="relative" ref={inputRef}>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            type="text"
            placeholder="Search or Ask something..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            onFocus={() => setShowSuggestions(true)}
            className="pl-10 pr-12 py-3 text-lg border-2 border-gray-200 focus:border-blue-500 rounded-lg"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2"
            onClick={() => setShowTips(!showTips)}
            onMouseEnter={() => handleTipsMouseEnter()}
            onMouseLeave={() => handleTipsMouseLeave()}
          >
            <Info className="h-4 w-4 text-gray-400" />
          </Button>
        </div>
        <Button
          onClick={() => handleSearch()}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700"
          disabled={!query.trim()}
        >
          Search
        </Button>
      </div>

      {/* Search Tips */}
      {showTips && (
        <Card className="absolute top-full left-0 right-0 mt-2 z-50 border-2 border-blue-200">
          <CardContent className="p-4">
            <h3 className="font-semibold text-sm text-gray-700 mb-2">Search Tips:</h3>
            <ul className="space-y-1">
              {searchTips.map((tip, index) => (
                <li
                  key={index}
                  className={`text-sm ${tip.startsWith("Sources:") ? "text-gray-500 italic text-xs mt-2 border-t pt-2" : "text-gray-600"}`}
                >
                  {tip.startsWith("Sources:") ? tip : `• ${tip}`}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Search Suggestions */}
      {showSuggestions && query.length > 0 && (
        <Card className="absolute top-full left-0 right-0 mt-2 z-40 border-2 border-gray-200">
          <CardContent className="p-2">
            <div className="text-xs text-gray-500 px-3 py-2 font-medium">Top 5 Suggestions</div>
            {searchSuggestions
              .filter((suggestion) => suggestion.text.toLowerCase().includes(query.toLowerCase()))
              .slice(0, 5)
              .map((suggestion, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 cursor-pointer rounded-lg"
                  onClick={() => handleSearch(suggestion.text)}
                >
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">{suggestion.text}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{suggestion.type}</span>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        {suggestion.match}% match
                      </span>
                      <span>{suggestion.source}</span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
              ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
