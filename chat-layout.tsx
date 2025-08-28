"use client"

import { useState, useEffect } from "react"
import { RoomSidebar } from "./room-sidebar"
import { ChatArea } from "./chat-area"
import { UserSidebar } from "./user-sidebar"
import { LoginModal } from "./login-modal"
import { MobileNavigation } from "./mobile-navigation"
import SocketClient from "@/lib/socket-client"
import type { ChatMessage, User } from "@/lib/socket"

export function ChatLayout() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [currentRoom, setCurrentRoom] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [connectedUsers, setConnectedUsers] = useState<User[]>([])
  const [typingUsers, setTypingUsers] = useState<string[]>([])
  const [isConnected, setIsConnected] = useState(false)
  const [showRoomSidebar, setShowRoomSidebar] = useState(false)
  const [showUserSidebar, setShowUserSidebar] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (currentUser) {
      setIsLoading(true)
      const socket = SocketClient.getInstance().connect()

      socket.on("connect", () => {
        setIsConnected(true)
        setIsLoading(false)
        SocketClient.getInstance().joinAsUser(currentUser)
      })

      socket.on("disconnect", () => {
        setIsConnected(false)
      })

      // Listen for real-time updates
      SocketClient.getInstance().onNewMessage((message) => {
        if (message.roomId === currentRoom) {
          setMessages((prev) => [...prev, message])
        }
      })

      SocketClient.getInstance().onRoomMessages((roomMessages) => {
        setMessages(roomMessages)
        setIsLoading(false)
      })

      SocketClient.getInstance().onUsersUpdated((users) => {
        setConnectedUsers(users)
      })

      SocketClient.getInstance().onUserTyping((userName) => {
        setTypingUsers((prev) => [...prev.filter((u) => u !== userName), userName])
        setTimeout(() => {
          setTypingUsers((prev) => prev.filter((u) => u !== userName))
        }, 3000)
      })

      SocketClient.getInstance().onUserStoppedTyping((userName) => {
        setTypingUsers((prev) => prev.filter((u) => u !== userName))
      })

      return () => {
        SocketClient.getInstance().removeAllListeners()
        SocketClient.getInstance().disconnect()
      }
    }
  }, [currentUser, currentRoom])

  const handleRoomChange = (roomId: string) => {
    if (currentRoom) {
      SocketClient.getInstance().leaveRoom(currentRoom)
    }
    setCurrentRoom(roomId)
    setMessages([])
    setIsLoading(true)
    SocketClient.getInstance().joinRoom(roomId)
    setShowRoomSidebar(false)
    setShowUserSidebar(false)
  }

  const handleSendMessage = (message: string) => {
    if (currentUser && currentRoom) {
      SocketClient.getInstance().sendMessage({
        message,
        roomId: currentRoom,
        senderId: currentUser.id,
        senderName: currentUser.name,
      })
    }
  }

  const handleTyping = (isTyping: boolean) => {
    if (currentUser && currentRoom) {
      if (isTyping) {
        SocketClient.getInstance().startTyping(currentRoom, currentUser.name)
      } else {
        SocketClient.getInstance().stopTyping(currentRoom, currentUser.name)
      }
    }
  }

  if (!currentUser) {
    return <LoginModal onLogin={setCurrentUser} />
  }

  return (
    <div className="flex h-screen bg-background relative">
      <MobileNavigation
        currentRoom={currentRoom}
        connectedUsers={connectedUsers}
        onToggleRooms={() => setShowRoomSidebar(!showRoomSidebar)}
        onToggleUsers={() => setShowUserSidebar(!showUserSidebar)}
        isConnected={isConnected}
      />

      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-300 ease-in-out
          lg:relative lg:translate-x-0 lg:z-0
          ${showRoomSidebar ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <RoomSidebar
          currentRoom={currentRoom}
          onRoomChange={handleRoomChange}
          currentUser={currentUser}
          onClose={() => setShowRoomSidebar(false)}
        />
      </div>

      {(showRoomSidebar || showUserSidebar) && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => {
            setShowRoomSidebar(false)
            setShowUserSidebar(false)
          }}
        />
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <ChatArea
          messages={messages}
          currentUser={currentUser}
          currentRoom={currentRoom}
          onSendMessage={handleSendMessage}
          onTyping={handleTyping}
          typingUsers={typingUsers}
          isConnected={isConnected}
          isLoading={isLoading}
        />
      </div>

      <div
        className={`
          fixed inset-y-0 right-0 z-50 w-64 bg-sidebar border-l border-sidebar-border transform transition-transform duration-300 ease-in-out
          lg:relative lg:translate-x-0 lg:z-0
          ${showUserSidebar ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <UserSidebar users={connectedUsers} currentUser={currentUser} onClose={() => setShowUserSidebar(false)} />
      </div>
    </div>
  )
}
