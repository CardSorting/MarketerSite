# NOORMME Landing Page

## Overview

This is a marketing landing page for NOORMME (pronounced "normie"), a SQLite automation library that auto-generates TypeScript types, repositories, and optimizations from existing databases. The application is built as a single-page marketing site showcasing the library's features, benefits, and quick-start guide.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- Single-page application (SPA) architecture with component-based design

**UI & Styling:**
- Tailwind CSS for utility-first styling with custom design tokens
- Shadcn/ui component library (New York style variant) for consistent, accessible UI components
- Radix UI primitives for headless, accessible component foundations
- Custom CSS variables for theming (light/dark mode support)
- Inter font for sans-serif, JetBrains Mono for monospace code displays

**State Management:**
- TanStack Query (React Query) v5 for server state management
- React hooks for local component state
- Custom hooks for reusable logic (clipboard operations, mobile detection, toast notifications)

**Component Structure:**
- Modular page sections (Hero, Features, CLI, Testimonials, Quickstart, Footer)
- Shared UI components library located in `client/src/components/ui/`
- Custom components in `client/src/components/`
- Pages organized in `client/src/pages/`

### Backend Architecture

**Server Framework:**
- Express.js server with TypeScript
- HTTP server creation with Node's built-in `http` module
- Custom middleware for JSON parsing with raw body capture
- Request logging middleware for API endpoints

**Development Setup:**
- Vite middleware integration for development mode
- Custom error overlay via Replit plugins
- Separate development and production build processes

**Data Layer:**
- In-memory storage implementation (`MemStorage`) as the current data persistence strategy
- Interface-based storage abstraction (`IStorage`) for future database integration
- User management with CRUD operations (create, get by ID, get by username)

### Database Configuration

**ORM & Schema:**
- Drizzle ORM configured for PostgreSQL dialect
- Schema defined in `shared/schema.ts` with Drizzle table definitions
- Zod integration for runtime validation via `drizzle-zod`
- Migration support with Drizzle Kit (migrations output to `./migrations`)

**Database Provider:**
- Configured for Neon serverless PostgreSQL (`@neondatabase/serverless`)
- Environment-based database URL configuration
- Session storage setup with `connect-pg-simple` for PostgreSQL-backed sessions

**Schema Design:**
- Users table with UUID primary keys (using `gen_random_uuid()`)
- Username and password fields with uniqueness constraint on username
- Type inference for insert and select operations

### Project Structure

**Module System:**
- ES Modules (ESM) throughout the codebase
- Path aliases configured for clean imports:
  - `@/*` → `client/src/*`
  - `@shared/*` → `shared/*`
  - `@assets/*` → `attached_assets/*`

**Build & Deployment:**
- Client builds to `dist/public/`
- Server bundles with esbuild for production
- Separate TypeScript configurations for incremental builds
- Development uses tsx for TypeScript execution

## External Dependencies

**Database & ORM:**
- PostgreSQL via Neon serverless driver
- Drizzle ORM for type-safe database operations
- Drizzle Kit for schema migrations
- PostgreSQL session store (connect-pg-simple)

**UI Component Libraries:**
- Radix UI (comprehensive set of accessible primitives for dialogs, dropdowns, menus, navigation, etc.)
- Shadcn/ui component system
- Embla Carousel for carousel functionality
- cmdk for command palette interface

**Development Tools:**
- Vite with React plugin
- Replit-specific plugins (runtime error modal, cartographer, dev banner)
- TypeScript 5.9+ for type checking
- PostCSS with Tailwind CSS and Autoprefixer

**Utilities:**
- date-fns for date manipulation
- class-variance-authority (CVA) for component variant styling
- clsx and tailwind-merge for conditional class handling
- nanoid for unique ID generation
- Lucide React for icons
- React Hook Form with Zod resolvers for form validation

**API & State:**
- TanStack React Query for data fetching and caching
- Custom fetch-based API client with credential handling
- Toast notification system via Radix UI Toast