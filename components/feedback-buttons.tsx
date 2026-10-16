"use client"

import { ThumbsUp, ThumbsDown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FeedbackButtonsProps {
  onFeedback: (type: "up" | "down") => void
  currentFeedback?: "up" | "down" | null
  size?: "sm" | "default"
}

export function FeedbackButtons({ onFeedback, currentFeedback, size = "default" }: FeedbackButtonsProps) {
  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size={size}
        onClick={() => onFeedback("up")}
        className={`${currentFeedback === "up" ? "bg-green-100 text-green-600" : "text-gray-500"} hover:bg-green-50 hover:text-green-600`}
      >
        <ThumbsUp className={`${size === "sm" ? "h-3 w-3" : "h-4 w-4"}`} />
      </Button>
      <Button
        variant="ghost"
        size={size}
        onClick={() => onFeedback("down")}
        className={`${currentFeedback === "down" ? "bg-red-100 text-red-600" : "text-gray-500"} hover:bg-red-50 hover:text-red-600`}
      >
        <ThumbsDown className={`${size === "sm" ? "h-3 w-3" : "h-4 w-4"}`} />
      </Button>
    </div>
  )
}
