const { chatRooms, connectedUsers } = require("./socket-storage")

function initializeSocketIO(io) {
  io.on("connection", (socket) => {
    console.log("[Socket.io] User connected:", socket.id)

    // Handle user joining
    socket.on("join-user", (userData) => {
      const user = {
        id: userData.id,
        name: userData.name,
        socketId: socket.id,
      }

      connectedUsers.set(socket.id, user)
      console.log("[Socket.io] User joined:", user.name)

      // Broadcast updated user list
      io.emit("users-updated", Array.from(connectedUsers.values()))
    })

    // Handle joining a chat room
    socket.on("join-room", (roomId) => {
      socket.join(roomId)
      console.log("[Socket.io] User joined room:", roomId)

      // Send existing messages in the room
      const roomMessages = chatRooms.get(roomId) || []
      socket.emit("room-messages", roomMessages)
    })

    // Handle leaving a chat room
    socket.on("leave-room", (roomId) => {
      socket.leave(roomId)
      console.log("[Socket.io] User left room:", roomId)
    })

    // Handle sending messages
    socket.on("send-message", (data) => {
      const chatMessage = {
        id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        senderId: data.senderId,
        senderName: data.senderName,
        message: data.message,
        timestamp: new Date(),
        roomId: data.roomId,
      }

      // Store message in room
      if (!chatRooms.has(data.roomId)) {
        chatRooms.set(data.roomId, [])
      }
      chatRooms.get(data.roomId).push(chatMessage)

      // Broadcast message to all users in the room
      io.to(data.roomId).emit("new-message", chatMessage)
      console.log("[Socket.io] Message sent to room:", data.roomId)
    })

    // Handle typing indicators
    socket.on("typing-start", (data) => {
      socket.to(data.roomId).emit("user-typing", data.userName)
    })

    socket.on("typing-stop", (data) => {
      socket.to(data.roomId).emit("user-stopped-typing", data.userName)
    })

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log("[Socket.io] User disconnected:", socket.id)
      connectedUsers.delete(socket.id)

      // Broadcast updated user list
      io.emit("users-updated", Array.from(connectedUsers.values()))
    })
  })

  return io
}

module.exports = { initializeSocketIO }
