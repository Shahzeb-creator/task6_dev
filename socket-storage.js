// In-memory storage for chat data
// In production, replace with database storage

const chatRooms = new Map()
const connectedUsers = new Map()

module.exports = {
  chatRooms,
  connectedUsers,
}
