# Project Management & Collaboration Tool

A comprehensive  management tool built with Next.js, featuring boards, lists, cards, drag-and-drop, real-time updates.

##  Features

- **Board Management**: Create and manage project boards
- **Lists & Cards**: Organize tasks in lists with detailed cards
- **Drag & Drop**: Intuitive drag-and-drop interface for task management
- **Real-time Updates**: Live collaboration with WebSocket integration
- **File Attachments**: Upload and manage files on cards
- **AI-Powered Features**:
  - Smart tagging and categorization
  - Intelligent search across cards and attachments
  - Content analysis and insights
- **User Authentication**: Secure user registration and login
- **Responsive Design**: Works seamlessly on desktop and mobile

##  Architecture

This project follows a **feature-based architecture** with clear separation of concerns:

- **`/app`** - Next.js App Router pages and API routes
- **`/features`** - Feature modules (auth, boards, lists, cards, ai, attachments)
- **`/components`** - Shared UI components
- **`/lib`** - Utilities, configurations, and validations
- **`/services`** - External service integrations
- **`/hooks`** - Shared React hooks
- **`/store`** - Global state management
- **`/types`** - TypeScript definitions


##  Tech Stack

- **Framework**: Next.js 15.5 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **State Management**: Zustand
- **Validation**: Zod
- **Drag & Drop**: @dnd-kit (recommended)
- **Real-time**: WebSocket/Server-Sent Events
- **AI Integration**: OpenAI API (configurable)


### Project Structure

```
📁 project-management-tool/
├── 📁 app/                      # Next.js App Router
├── 📁 features/                 # Feature modules
│   ├── 📁 auth/                # Authentication
│   ├── 📁 boards/              # Board management
│   ├── 📁 lists/               # List management
│   ├── 📁 cards/               # Card management
│   ├── 📁 attachments/         # File management
│   └── 📁 ai/                  # AI-powered features
├── 📁 components/               # Shared components
├── 📁 lib/                     # Utilities & config
├── 📁 services/                # External services
└── 📁 types/                   # TypeScript types
```

## 📦 Installation

 **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd project_management_and_collaboration_tool
   ```

### Adding New Features

1. **Create feature directory**:
   ```bash
   mkdir -p features/new-feature/{components,hooks,services,types}
   ```

2. **Follow the pattern**:
   - `components/` - React components
   - `hooks/` - Custom hooks
   - `services/` - API calls and business logic
   - `types/` - TypeScript definitions
   - `store/` - Feature state (if needed)

3. **Export from index files**:
   ```typescript
   // features/new-feature/index.ts
   export * from './components';
   export * from './hooks';
   export * from './services';
   export * from './types';
   ```


### Real-time Features

1. **Install WebSocket library**:
   ```bash
   npm install socket.io socket.io-client
   ```

2. **Configure WebSocket server** in `services/websocket/`

3. **Use real-time hooks** in components:
   ```typescript
   import { useRealtime } from '@/hooks/realtime';
   
   const { subscribe, emit } = useRealtime(boardId);
   ```


##  API Documentation

### Boards
- `GET /api/boards` - List user's boards
- `POST /api/boards` - Create new board
- `GET /api/boards/[id]` - Get board details
- `PATCH /api/boards/[id]` - Update board
- `DELETE /api/boards/[id]` - Delete board

### Lists
- `GET /api/lists?boardId=[id]` - Get board lists
- `POST /api/lists` - Create new list
- `PATCH /api/lists/[id]` - Update list
- `DELETE /api/lists/[id]` - Delete list

### Cards
- `GET /api/cards?listId=[id]` - Get list cards
- `POST /api/cards` - Create new card
- `PATCH /api/cards/[id]` - Update card
- `DELETE /api/cards/[id]` - Delete card
- `POST /api/cards/move` - Move card between lists

### AI Features
- `POST /api/ai/search` - Search cards and attachments
- `POST /api/ai/tags` - Generate smart tags
- `POST /api/ai/categorize` - Categorize content


## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make changes and add tests
4. Commit: `git commit -m 'Add new feature'`
5. Push: `git push origin feature/new-feature`
6. Open a Pull Request


##  Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Zustand](https://zustand-demo.pmnd.rs/)
