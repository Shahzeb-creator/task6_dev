"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Hash, Users, X } from "lucide-react"
import ChatAPI from "@/lib/api-client"
import type { User } from "@/lib/socket"

interface Room {
  id: string
  name: string
  messageCount: number
}

interface RoomSidebarProps {
  currentRoom: string | null
  onRoomChange: (roomId: string) => void
  currentUser: User
  onClose?: () => void
}

export function RoomSidebar({ currentRoom, onRoomChange, currentUser, onClose }: RoomSidebarProps) {
  const [rooms, setRooms] = useState<Room[]>([])
  const [newRoomName, setNewRoomName] = useState("")
  const [showCreateRoom, setShowCreateRoom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadRooms()
  }, [])

  const loadRooms = async () => {
    try {
      setIsLoading(true)
      const roomsData = await ChatAPI.getRooms()
      setRooms(roomsData)
    } catch (error) {
      console.error("[v0] Failed to load rooms:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newRoomName.trim()) {
      try {
        const newRoom = await ChatAPI.createRoom(newRoomName.trim())
        setRooms((prev) => [...prev, newRoom])
        setNewRoomName("")
        setShowCreateRoom(false)
        onRoomChange(newRoom.roomId)
      } catch (error) {
        console.error("[v0] Failed to create room:", error)
      }
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-sidebar-foreground">Chat Rooms</h2>
          <div className="flex items-center gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowCreateRoom(!showCreateRoom)}
              className="h-8 w-8 p-0"
            >
              <Plus className="h-4 w-4" />
            </Button>
            {onClose && (
              <Button size="sm" variant="ghost" onClick={onClose} className="h-8 w-8 p-0 lg:hidden">
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Create Room Form */}
        {showCreateRoom && (
          <div className="mt-3 space-y-2 animate-in slide-in-from-top-2 duration-200">
            <form onSubmit={handleCreateRoom} className="space-y-2">
              <Input
                type="text"
                placeholder="Room name"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                className="h-8 text-sm"
                autoFocus
              />
              <div className="flex gap-2">
                <Button type="submit" size="sm" className="h-7 text-xs">
                  Create
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-7 text-xs"
                  onClick={() => {
                    setShowCreateRoom(false)
                    setNewRoomName("")
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Room List */}
      <div className="flex-1 overflow-y-auto p-2">
        {isLoading ? (
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-12 bg-sidebar-primary/50 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            {rooms.map((room) => (
              <Card
                key={room.id}
                className={`
                  p-3 cursor-pointer transition-all duration-200 hover:bg-sidebar-accent/50 hover:shadow-sm
                  ${
                    currentRoom === room.id
                      ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm ring-1 ring-sidebar-accent/20"
                      : "bg-transparent hover:scale-[1.02]"
                  }
                `}
                onClick={() => onRoomChange(room.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <Hash className="h-4 w-4 flex-shrink-0" />
                    <span className="font-medium truncate">{room.name}</span>
                  </div>
                  {room.messageCount > 0 && (
                    <Badge variant="secondary" className="text-xs animate-in zoom-in-50 duration-200">
                      {room.messageCount}
                    </Badge>
                  )}
                </div>
              </Card>
            ))}

            {rooms.length === 0 && !isLoading && (
              <div className="text-center py-8 text-muted-foreground animate-in fade-in-50 duration-500">
                <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No rooms yet</p>
                <p className="text-xs">Create one to get started</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* User Info */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-sidebar-foreground">{currentUser.name}</span>
        </div>
      </div>
    </div>
  )
}
