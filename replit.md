# Restaurant Admin Dashboard

## Overview

This is a React-based restaurant admin dashboard application built with a modern tech stack. The application features a dark theme UI with a comprehensive restaurant management system including menu management, ordering, and customer interaction features.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with a custom dark theme
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **Session Management**: PostgreSQL session store (connect-pg-simple)
- **API Design**: RESTful API with JSON responses

### Development Setup
- **Monorepo Structure**: Client, server, and shared code in one repository
- **Hot Reload**: Vite HMR for frontend, tsx for backend development
- **Build Process**: Vite builds frontend, esbuild bundles backend
- **Type Safety**: Shared TypeScript types between frontend and backend

## Key Components

### Database Schema
- **Categories**: Restaurant food categories (Pizza, Chicken, Beverages, etc.)
- **Dishes**: Menu items with pricing, ratings, and popularity flags
- **Cart Items**: User shopping cart management
- **Users**: Basic user authentication and balance tracking

### Core Features
- **Dashboard**: Main interface with KPI cards, banners, and navigation
- **Menu Management**: Category-based food organization
- **Order System**: Shopping cart with quantity management
- **Popular Items**: Highlighted dishes based on popularity flags
- **Balance System**: User wallet functionality with top-up/transfer options

### UI Components
- **Sidebar Navigation**: Collapsible menu with restaurant management sections
- **Header**: Search, notifications, and user profile
- **Right Panel**: Balance card, address info, and cart summary
- **Responsive Design**: Mobile-first approach with breakpoint handling

## Data Flow

1. **Client Requests**: React components use TanStack Query for API calls
2. **API Layer**: Express routes handle CRUD operations
3. **Data Storage**: In-memory storage with seeded data (production uses PostgreSQL)
4. **State Management**: React Query manages server state and caching
5. **Real-time Updates**: Optimistic updates with query invalidation

## External Dependencies

### UI & Styling
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Class Variance Authority**: Component variant management

### Data & API
- **TanStack Query**: Server state management
- **Drizzle ORM**: Type-safe database operations
- **Zod**: Schema validation
- **Date-fns**: Date manipulation utilities

### Development Tools
- **Vite**: Build tool and dev server
- **ESBuild**: Backend bundling
- **TSX**: TypeScript execution
- **Wouter**: Lightweight router

## Deployment Strategy

### Development
- **Frontend**: Vite dev server with HMR
- **Backend**: TSX with file watching
- **Database**: Environment-based configuration

### Production
- **Frontend**: Static build output to `dist/public`
- **Backend**: Bundled Node.js application
- **Database**: PostgreSQL via DATABASE_URL environment variable
- **Deployment**: Single artifact with static files and API server

### Environment Configuration
- **DATABASE_URL**: PostgreSQL connection string
- **NODE_ENV**: Environment detection
- **REPL_ID**: Replit-specific development features

The application follows a modern full-stack architecture with strong type safety, responsive design, and efficient state management suitable for a restaurant management system.