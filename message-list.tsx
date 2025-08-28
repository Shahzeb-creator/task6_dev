"use client"

import { MessageBubble } from "./message-bubble"
import type { ChatMessage, User } from "@/lib/socket"

interface MessageListProps {
  messages: ChatMessage[]
  currentUser: User
}

export function MessageList({ messages, currentUser }: MessageListProps) {
  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center text-muted-foreground">
          <div className="text-4xl mb-2">💭</div>
          <p>No messages yet</p>
          <p className="text-sm">Be the first to say something!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4">
      {messages.map((message, index) => {
        const prevMessage = index > 0 ? messages[index - 1] : null
        const showAvatar = !prevMessage || prevMessage.senderId !== message.senderId

        return (
          <MessageBubble
            key={message.id}
            message={message}
            isOwn={message.senderId === currentUser.id}
            showAvatar={showAvatar}
          />
        )
      })}
    </div>
  )
}
