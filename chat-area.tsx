"use client"

import { useEffect, useRef } from "react"
import { MessageList } from "./message-list"
import { MessageInput } from "./message-input"
import { Badge } from "@/components/ui/badge"
import { Wifi, WifiOff, Loader2 } from "lucide-react"
import type { ChatMessage, User } from "@/lib/socket"

interface ChatAreaProps {
  messages: ChatMessage[]
  currentUser: User
  currentRoom: string | null
  onSendMessage: (message: string) => void
  onTyping: (isTyping: boolean) => void
  typingUsers: string[]
  isConnected: boolean
  isLoading?: boolean
}

export function ChatArea({
  messages,
  currentUser,
  currentRoom,
  onSendMessage,
  onTyping,
  typingUsers,
  isConnected,
  isLoading = false,
}: ChatAreaProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  if (!currentRoom) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background pt-16 lg:pt-0">
        <div className="text-center animate-in fade-in-50 duration-500">
          <div className="text-6xl mb-4">💬</div>
          <h2 className="text-xl font-semibold mb-2">Welcome to Chat</h2>
          <p className="text-muted-foreground">Select a room to start chatting</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full pt-16 lg:pt-0">
      <div className="p-4 border-b border-border bg-card shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="font-semibold">Room {currentRoom}</h1>
            <Badge variant={isConnected ? "default" : "destructive"} className="text-xs">
              {isConnected ? (
                <>
                  <Wifi className="h-3 w-3 mr-1" />
                  <span className="hidden sm:inline">Connected</span>
                </>
              ) : (
                <>
                  <WifiOff className="h-3 w-3 mr-1" />
                  <span className="hidden sm:inline">Disconnected</span>
                </>
              )}
            </Badge>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Loading messages...</p>
            </div>
          </div>
        ) : (
          <MessageList messages={messages} currentUser={currentUser} />
        )}

        {/* Typing Indicator */}
        {typingUsers.length > 0 && (
          <div className="px-4 py-2 animate-in slide-in-from-bottom-2 duration-200">
            <div className="text-sm text-muted-foreground italic flex items-center gap-2">
              <div className="flex gap-1">
                <div
                  className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <div
                  className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <div
                  className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
              {typingUsers.length === 1
                ? `${typingUsers[0]} is typing...`
                : `${typingUsers.slice(0, -1).join(", ")} and ${typingUsers[typingUsers.length - 1]} are typing...`}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="border-t border-border bg-card shadow-lg">
        <MessageInput onSendMessage={onSendMessage} onTyping={onTyping} />
      </div>
    </div>
  )
}
