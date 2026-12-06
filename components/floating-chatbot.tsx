"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  feedback?: "up" | "down" | null
}

interface FloatingChatbotProps {
  searchContext?: {
    query: string
    aiSummary?: boolean
  }
  isOpen?: boolean
  onToggle?: (open: boolean) => void
}

export function FloatingChatbot({ searchContext, isOpen: externalIsOpen, onToggle }: FloatingChatbotProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false)

  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen
  const setIsOpen = onToggle || setInternalIsOpen

  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Load chat history from localStorage (simulate 3-day history)
    const savedMessages = localStorage.getItem("devhub-chat-history")
    if (!savedMessages) return
    try {
      const parsed = JSON.parse(savedMessages)
      if (!Array.isArray(parsed)) {
        localStorage.removeItem("devhub-chat-history")
        return
      }
      const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      const recentMessages = parsed.filter((msg: Message) => msg && msg.timestamp && new Date(msg.timestamp) > threeDaysAgo)
      setMessages(recentMessages)
    } catch {
      localStorage.removeItem("devhub-chat-history")
    }
  }, [])

  useEffect(() => {
    // Save messages to localStorage
    if (messages.length > 0) {
      localStorage.setItem("devhub-chat-history", JSON.stringify(messages))
    }
  }, [messages])

  useEffect(() => {
    // Clear messages when search context changes (new search)
    if (searchContext) {
      setMessages([])
    }
  }, [searchContext])

  useEffect(() => {
    // Add context message when search context is provided and messages are empty
    if (searchContext && isOpen && messages.length === 0) {
      const contextMessage: Message = {
        id: Date.now().toString(),
        type: "assistant",
        content: `You searched for "${searchContext.query}". ${searchContext.aiSummary ? "Based on the summary above, " : ""}How can I help?`,
        timestamp: new Date(),
      }
      setMessages([contextMessage])
    }
  }, [searchContext, isOpen, messages.length])

  const handleSend = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: generateAIResponse(inputValue, searchContext),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleFeedback = (messageId: string, feedback: "up" | "down") => {
    setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, feedback } : msg)))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const generateAIResponse = (query: string, context?: { query: string; aiSummary?: boolean }) => {
    const responses = [
      `I can help with "${query}". Would you like code examples or docs?`,
      `Let me search our knowledge base for "${query}". What specific info do you need?`,
      `For "${query}", I recommend checking our API docs. Need examples?`,
      `I can assist with "${query}". What aspect should I focus on?`,
    ]

    if (context) {
      return `About "${context.query}" - ${responses[Math.floor(Math.random() * responses.length)]}`
    }

    return responses[Math.floor(Math.random() * responses.length)]
  }

  return (
    <>
      {/* Floating Button */}
      <Button
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-blue-600 hover:bg-blue-700 z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-96 z-40 max-w-[calc(100vw-3rem)]">
          <Card className="w-full h-full shadow-xl flex flex-col overflow-hidden">
            <CardHeader className="pb-3 flex-shrink-0">
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                AI Assistant
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
              <ScrollArea className="flex-1 overflow-hidden">
                <div className="px-4 py-2">
                  <div className="space-y-4 pb-4">
                    {messages.length === 0 && (
                      <div className="text-center text-gray-500 py-8">
                        <MessageCircle className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                        <p>How can I help you today?</p>
                      </div>
                    )}

                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[280px] p-3 rounded-lg ${
                            message.type === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"
                          }`}
                          style={{
                            wordBreak: "break-word",
                            overflowWrap: "break-word",
                            hyphens: "auto",
                            maxWidth: "280px",
                            minWidth: "0",
                          }}
                        >
                          <div
                            className="text-sm leading-relaxed"
                            style={{
                              wordBreak: "break-word",
                              overflowWrap: "break-word",
                              whiteSpace: "pre-wrap",
                              maxWidth: "100%",
                            }}
                          >
                            {message.content}
                          </div>
                        </div>
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-gray-100 p-3 rounded-lg">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              <div className="p-4 border-t flex-shrink-0">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your message..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1"
                  />
                  <Button onClick={handleSend} size="sm">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Button variant="ghost" size="sm" className="text-xs">
                    <Search className="h-3 w-3 mr-1" />
                    Search
                  </Button>
                  <span className="text-xs text-gray-500">or ask anything</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
