"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, X } from "lucide-react"
import type { User } from "@/lib/socket"

interface UserSidebarProps {
  users: User[]
  currentUser: User
  onClose?: () => void
}

export function UserSidebar({ users, currentUser, onClose }: UserSidebarProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            <h2 className="font-semibold text-sidebar-foreground">Online Users</h2>
            <Badge variant="secondary" className="text-xs">
              {users.length}
            </Badge>
          </div>
          {onClose && (
            <Button size="sm" variant="ghost" onClick={onClose} className="h-8 w-8 p-0 lg:hidden">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto p-2">
        <div className="space-y-2">
          {users.map((user, index) => (
            <div
              key={user.id}
              className={`
                flex items-center gap-3 p-2 rounded-lg transition-all duration-200 hover:shadow-sm
                animate-in slide-in-from-right-2 duration-300
                ${
                  user.id === currentUser.id
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                    : "hover:bg-sidebar-primary hover:scale-[1.02]"
                }
              `}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Avatar className="h-8 w-8 ring-2 ring-background">
                <AvatarFallback className="text-xs bg-secondary text-secondary-foreground">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium truncate">{user.name}</span>
                  {user.id === currentUser.id && (
                    <Badge variant="outline" className="text-xs">
                      You
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-muted-foreground">Online</span>
                </div>
              </div>
            </div>
          ))}

          {users.length === 0 && (
            <div className="text-center py-8 text-muted-foreground animate-in fade-in-50 duration-500">
              <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No users online</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
