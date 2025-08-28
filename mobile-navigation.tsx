"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Menu, Users, Hash, Wifi, WifiOff } from "lucide-react"
import type { User } from "@/lib/socket"

interface MobileNavigationProps {
  currentRoom: string | null
  connectedUsers: User[]
  onToggleRooms: () => void
  onToggleUsers: () => void
  isConnected: boolean
}

export function MobileNavigation({
  currentRoom,
  connectedUsers,
  onToggleRooms,
  onToggleUsers,
  isConnected,
}: MobileNavigationProps) {
  return (
    <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-card border-b border-border px-4 py-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={onToggleRooms} className="p-2">
            <Menu className="h-4 w-4" />
          </Button>

          <div className="flex items-center gap-2">
            <Hash className="h-4 w-4" />
            <span className="font-medium text-sm">{currentRoom ? `Room ${currentRoom}` : "Select Room"}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={isConnected ? "default" : "destructive"} className="text-xs">
            {isConnected ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
          </Badge>

          <Button variant="ghost" size="sm" onClick={onToggleUsers} className="p-2">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <Badge variant="secondary" className="text-xs">
                {connectedUsers.length}
              </Badge>
            </div>
          </Button>
        </div>
      </div>
    </div>
  )
}
