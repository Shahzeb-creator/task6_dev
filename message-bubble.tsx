"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { formatDistanceToNow } from "date-fns"
import type { ChatMessage } from "@/lib/socket"

interface MessageBubbleProps {
  message: ChatMessage
  isOwn: boolean
  showAvatar: boolean
}

export function MessageBubble({ message, isOwn, showAvatar }: MessageBubbleProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div
      className={`flex gap-3 animate-in slide-in-from-bottom-2 duration-300 ${isOwn ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        {showAvatar ? (
          <Avatar className="h-8 w-8 ring-2 ring-background shadow-sm">
            <AvatarFallback className="text-xs bg-secondary text-secondary-foreground">
              {getInitials(message.senderName)}
            </AvatarFallback>
          </Avatar>
        ) : (
          <div className="h-8 w-8" />
        )}
      </div>

      {/* Message Content */}
      <div className={`flex flex-col max-w-xs lg:max-w-md ${isOwn ? "items-end" : "items-start"}`}>
        {showAvatar && (
          <div className={`flex items-center gap-2 mb-1 ${isOwn ? "flex-row-reverse" : "flex-row"}`}>
            <span className="text-sm font-medium text-foreground">{message.senderName}</span>
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
            </span>
          </div>
        )}

        <Card
          className={`
            p-3 shadow-sm transition-all duration-200 hover:shadow-md
            ${
              isOwn
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-card text-card-foreground hover:bg-card/80"
            }
          `}
        >
          <p className="text-sm whitespace-pre-wrap break-words leading-relaxed">{message.message}</p>
        </Card>
      </div>
    </div>
  )
}
