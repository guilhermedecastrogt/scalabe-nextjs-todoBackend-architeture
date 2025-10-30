# Todo Backend - Scalable Next.js Architecture

A production-ready Todo CRUD application built with Next.js 14, featuring a clean architecture designed for scalability and maintainability.

## 🏗️ Architecture Overview

This project implements a **Feature-Sliced Design** pattern with **Server-First Architecture**, providing a solid foundation for scalable web applications.

### Core Architecture Principles

- **Server-First Approach**: Leverages React Server Components and Server Actions
- **Type Safety**: End-to-end TypeScript with runtime validation
- **Repository Pattern**: Clean separation between business logic and data access
- **Progressive Enhancement**: Works without JavaScript enabled

## 🚀 Technology Stack

### Core Framework
- **Next.js 14.2.5** - App Router with React Server Components
- **React 18.2.0** - Server-side rendering and hydration
- **TypeScript 5.4.5** - Strict type checking (ES2020 target)

### Database & ORM
- **Prisma 5.15.0** - Type-safe database client and migrations
- **SQLite** - Default database (easily switchable)
- **Zod 3.22.4** - Runtime validation and schema parsing

### Styling & UI
- **Tailwind CSS 3.4.3** - Utility-first CSS framework
- **PostCSS 8.4.31** - CSS processing with Autoprefixer

## 📁 Project Structure

```
src/
├── features/todos/           # Todo domain feature
│   ├── actions/             # Server actions (createTodo, setTodoDone, deleteTodo)
│   ├── components/          # UI components (TodoForm, TodoList)
│   ├── domain/              # Types and Zod schemas
│   └── repo/                # Repository interface & Prisma implementation
├── lib/                     # Shared utilities
│   ├── db/                  # Database client (Prisma singleton)
│   ├── utils/               # Helper functions (ID generation)
│   └── validation/          # Shared validation schemas
├── ui/                      # Reusable UI atoms (Button component)
├── app/                     # Next.js App Router pages
│   ├── layout.tsx           # Root layout with navigation
│   ├── page.tsx             # Home page
│   └── (dashboard)/todos/   # Todo management page
└── config/                  # Environment configuration
```

## 🔄 Data Flow Architecture

```mermaid
graph TD
    A[UI Form] --> B[Server Action]
    B --> C[Zod Validation]
    C --> D[Repository Interface]
    D --> E[Prisma Implementation]
    E --> F[SQLite Database]
    F --> G[Auto-revalidation]
    G --> A
```

1. **UI Layer** → Native HTML forms with progressive enhancement
2. **Server Actions** → Direct server-side form handling
3. **Validation Layer** → Zod schemas ensure data integrity
4. **Repository Pattern** → Abstract data access interface
5. **Database Layer** → Prisma with automatic type generation

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd todoBACKEND

# Install dependencies
pnpm install

# Set up the database
pnpm prisma db push

# Start development server
pnpm dev
```

Visit `http://localhost:3000` to see the application.

### Environment Setup

Create a `.env` file (use `.env.example` as template):

```env
DATABASE_URL="file:./dev.db"
```

## 🏛️ Architectural Decisions

### 1. Server-First Architecture

**Why**: Reduces client-side JavaScript, improves performance, and enables progressive enhancement.

```typescript
// Server Actions handle all mutations
export async function createTodo(formData: FormData) {
  const result = createTodoSchema.safeParse({
    title: formData.get("title"),
  })
  
  if (!result.success) return { error: "Invalid input" }
  
  await todoRepo.create(result.data.title)
  revalidatePath("/todos")
}
```

### 2. Repository Pattern

**Why**: Enables easy testing, database provider switching, and clean separation of concerns.

```typescript
interface TodoRepo {
  findAll(): Promise<Todo[]>
  create(title: string): Promise<Todo>
  setDone(id: string, done: boolean): Promise<Todo>
  delete(id: string): Promise<void>
}
```

### 3. Feature-Sliced Design

**Why**: Organizes code by business features rather than technical layers, improving maintainability.

Each feature contains:
- **Actions**: Server-side business logic
- **Components**: UI components specific to the feature
- **Domain**: Types, schemas, and business rules
- **Repository**: Data access layer

## 📈 Scalability Features

### Database Scalability

**Current**: SQLite for development
**Production Ready**: Switch to PostgreSQL/MySQL via connection string

```typescript
// Easy provider switching
const DATABASE_URL = process.env.DATABASE_URL || "file:./dev.db"
```

### Horizontal Scaling

- **Stateless Design**: No server-side sessions
- **Database Connection Pooling**: Prisma handles connections efficiently
- **CDN Ready**: Static assets can be served from CDN

### Performance Optimizations

- **React Server Components**: Reduced client bundle size
- **Automatic Code Splitting**: Next.js splits code by routes
- **Image Optimization**: Built-in Next.js image optimization
- **CSS Purging**: Tailwind removes unused styles in production

## 🔧 Development Scripts

```bash
# Development
pnpm dev              # Start development server
pnpm build            # Build for production
pnpm start            # Start production server

# Database
pnpm prisma:generate  # Generate Prisma client
pnpm prisma:push      # Push schema changes to database
pnpm prisma:studio    # Open Prisma Studio (database GUI)

# Production Migration (recommended)
pnpm prisma migrate dev --name init
```

## 🚀 Deployment Guide

### 1. Database Migration Strategy

**Development**: Use `prisma db push` for rapid prototyping
**Production**: Use `prisma migrate` for versioned migrations

```bash
# Generate migration files
pnpm prisma migrate dev --name add_todos_table

# Deploy to production
pnpm prisma migrate deploy
```

### 2. Environment Variables

```env
# Production environment
DATABASE_URL="postgresql://user:password@host:port/database"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="https://your-domain.com"
```

### 3. Deployment Platforms

**Recommended Platforms**:
- **Vercel**: Zero-config deployment with Next.js
- **Railway**: Easy database + app deployment
- **Docker**: Containerized deployment

```dockerfile
# Example Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔄 Extension Points

### Adding New Features

1. **Create Feature Directory**: `src/features/new-feature/`
2. **Define Domain Types**: Add schemas and interfaces
3. **Implement Repository**: Create data access layer
4. **Add Server Actions**: Handle business logic
5. **Build UI Components**: Create React components

### Database Schema Evolution

```prisma
// Example: Adding user authentication
model User {
  id    String @id @default(cuid())
  email String @unique
  todos Todo[]
}

model Todo {
  id     String @id @default(cuid())
  title  String
  done   Boolean @default(false)
  userId String
  user   User    @relation(fields: [userId], references: [id])
}
```

### API Extension

```typescript
// Add REST API routes
// src/app/api/todos/route.ts
export async function GET() {
  const todos = await todoRepo.findAll()
  return Response.json(todos)
}
```

## 🧪 Testing Strategy

### Recommended Testing Stack

```bash
# Add testing dependencies
pnpm add -D vitest @testing-library/react @testing-library/jest-dom
```

### Test Structure

```
tests/
├── unit/                 # Unit tests for utilities
├── integration/          # Repository and database tests
└── e2e/                  # End-to-end tests with Playwright
```

## 📊 Monitoring & Observability

### Production Monitoring

- **Error Tracking**: Sentry integration
- **Performance**: Vercel Analytics or custom metrics
- **Database**: Prisma query logging and metrics

```typescript
// Add logging middleware
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
})
```
