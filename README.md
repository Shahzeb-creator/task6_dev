# Real-time Chat Application

A modern real-time chat application built with Next.js, Socket.io, and TypeScript. Features include real-time messaging, room management, user presence indicators, and mobile-responsive design.

## Features

- 🚀 Real-time messaging with Socket.io
- 💬 Multiple chat rooms
- 👥 User presence indicators
- 📱 Mobile-responsive design
- ⌨️ Typing indicators
- 🎨 Modern UI with Tailwind CSS
- 🔄 Automatic reconnection
- 📊 Message history

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Real-time**: Socket.io
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom components with shadcn/ui patterns
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd realtime-chat-app
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
pnpm install
\`\`\`

3. Copy environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Update environment variables in `.env.local`:
\`\`\`env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
PORT=3000
\`\`\`

### Development

Run the development server:
\`\`\`bash
npm run dev
# or
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

1. Build the application:
\`\`\`bash
npm run build
\`\`\`

2. Start the production server:
\`\`\`bash
npm start
\`\`\`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_APP_URL`: Your Vercel deployment URL
4. Deploy!

### Docker

1. Build the Docker image:
\`\`\`bash
docker build -t chat-app .
\`\`\`

2. Run the container:
\`\`\`bash
docker run -p 3000:3000 -e NEXT_PUBLIC_APP_URL=http://localhost:3000 chat-app
\`\`\`

### Other Platforms

The application can be deployed to any platform that supports Node.js:
- Railway
- Render
- DigitalOcean App Platform
- AWS/GCP/Azure

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_APP_URL` | Public URL of your application | `http://localhost:3000` |
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3000` |
| `HOSTNAME` | Server hostname | `localhost` |

## Architecture

### Socket.io Integration

The application uses a custom Next.js server (`server.js`) to integrate Socket.io with Next.js. This allows for:
- Real-time bidirectional communication
- Room-based messaging
- User presence tracking
- Typing indicators

### Data Storage

Currently uses in-memory storage for simplicity. For production, consider:
- Database integration (PostgreSQL, MongoDB)
- Redis for session management
- Message persistence

### Mobile Responsiveness

- Collapsible sidebars on mobile
- Touch-friendly interactions
- Responsive typography and spacing
- Mobile navigation patterns

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
