# replit.md

## Overview

This is a modern full-stack web application built with React and Express, featuring a premium marketing agency website (Udyatt Marketing) focused on ROI-driven sales strategies. The application specializes in lead generation, ADS management, and sales optimization with a clean, professional design. It uses TypeScript throughout and follows a monorepo structure with shared schemas and components.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui components
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: Framer Motion for smooth transitions and interactions

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **Database**: PostgreSQL with Drizzle ORM
- **Validation**: Zod schemas shared between client and server
- **Development**: Vite for development server and hot module replacement

### Build System
- **Bundler**: Vite for frontend, esbuild for backend
- **Development**: Integrated development server with Vite middleware
- **Production**: Static files served by Express with API routes

## Key Components

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: Neon serverless PostgreSQL
- **Schema**: Centralized in `shared/schema.ts` with contact submissions table
- **Migrations**: Drizzle Kit for database migrations

### API Layer
- **REST API**: Express.js with JSON middleware
- **Endpoints**: 
  - `POST /api/contact` - Contact form submission
  - `GET /api/contact` - Get all submissions (admin)
- **Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error middleware

### Frontend Components
- **Page Structure**: Single-page application with Hero, Services, Why Choose Us, and Contact sections
- **Form System**: Contact form with real-time validation and sales-focused fields
- **UI Library**: Complete shadcn/ui component library
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Performance**: Smooth animations with Framer Motion and optimized loading
- **Branding**: Custom vector logo and Pelourinho background image

### Storage Layer
- **Current**: In-memory storage implementation for development
- **Production**: Configurable storage interface ready for database integration
- **Data Model**: Contact submissions with validation and timestamps

## Data Flow

1. **Client Request**: User interacts with React components
2. **Form Submission**: React Hook Form validates with Zod schemas
3. **API Call**: TanStack Query sends validated data to Express API
4. **Server Processing**: Express validates request and stores data
5. **Database Storage**: Drizzle ORM handles database operations
6. **Response**: Success/error feedback shown via toast notifications

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver
- **drizzle-orm**: Type-safe database ORM
- **@tanstack/react-query**: Server state management
- **@hookform/resolvers**: Form validation integration
- **framer-motion**: Animation library
- **wouter**: Lightweight routing

### UI Dependencies
- **@radix-ui/***: Headless UI component primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant management

### Development Dependencies
- **vite**: Frontend build tool and dev server
- **tsx**: TypeScript execution for Node.js
- **drizzle-kit**: Database migration tool
- **@replit/vite-plugin-***: Replit-specific development tools

## Deployment Strategy

### Development
- **Frontend**: Vite dev server with HMR
- **Backend**: tsx with auto-restart on changes
- **Database**: Drizzle push for schema synchronization
- **Environment**: NODE_ENV=development

### Production
- **Build Process**: 
  1. Vite builds frontend to `dist/public`
  2. esbuild bundles backend to `dist/index.js`
- **Static Serving**: Express serves built frontend files
- **Database**: Drizzle migrations for schema updates
- **Environment**: NODE_ENV=production

### Environment Variables
- **DATABASE_URL**: PostgreSQL connection string (required)
- **NODE_ENV**: Environment mode (development/production)
- **REPL_ID**: Replit-specific identifier for development tools

## Changelog

```
Changelog:
- July 08, 2025. Initial setup
- July 08, 2025. Major redesign focused on sales and ROI:
  * Updated hero section with ROI-focused messaging
  * Replaced testimonials with "Why Choose Us" section
  * Updated services to emphasize lead generation and sales
  * Implemented custom vector logo based on brand identity
  * Added Pelourinho background image for premium look
  * Updated contact form with sales-focused fields
  * Single call-to-action button that dials phone number
  * Removed case studies and testimonials per user request
  * Made design more professional and clean
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```