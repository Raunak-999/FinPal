# Overview

FinPal is a modern student finance management web application specifically designed for Indian college students. The application serves as an AI-powered finance companion that helps students manage their expenses, track savings goals, participate in group finance activities, and learn financial literacy through interactive modules. Built with a full-stack TypeScript architecture, FinPal offers a youth-friendly interface with engaging animations and smart financial insights including peer pressure detection and round-up savings features.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built using React with TypeScript and follows a component-based architecture:

- **UI Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom FinPal color scheme and component system
- **Component Library**: Radix UI primitives with shadcn/ui components for consistent design
- **State Management**: TanStack React Query for server state management and caching
- **Animations**: Framer Motion for smooth page transitions and micro-interactions
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Charts**: Chart.js for expense visualization and analytics

The application uses a mobile-first responsive design with a bottom navigation pattern optimized for student mobile usage. Custom CSS variables define the FinPal brand colors (teal/blue to purple gradients with orange accents).

## Backend Architecture

The backend follows an Express.js-based REST API architecture:

- **Server Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL configured for use with Neon serverless database
- **Data Storage**: In-memory storage implementation with interface for easy database migration
- **API Design**: RESTful endpoints following standard HTTP methods
- **Session Management**: Express sessions with PostgreSQL session store
- **Development**: Hot reload with Vite integration for seamless development experience

The server implements a layered architecture with clear separation between routes, business logic, and data access layers.

## Database Schema Design

The database schema is designed around student finance management needs:

- **Users**: Student profiles with onboarding data (age, college tier, city type, allowance)
- **Expenses**: Transaction records with categorization and group expense support
- **Groups**: Collaborative expense sharing between students
- **Savings Goals**: Multiple goal types including emergency funds and round-up savings
- **Financial Literacy**: Progress tracking for educational modules

All tables use UUID primary keys and include proper foreign key relationships with cascade handling.

## State Management Strategy

The application uses a hybrid state management approach:

- **Server State**: TanStack React Query handles API data fetching, caching, and synchronization
- **Client State**: React useState and useContext for component-level state
- **Persistent State**: Custom useLocalStorage hook for user preferences and temporary data
- **Form State**: React Hook Form manages form validation and submission states

This approach minimizes complexity while ensuring optimal performance and user experience.

## Development and Build System

The project uses a modern development setup:

- **Build Tool**: Vite for fast development and optimized production builds
- **TypeScript**: Strict type checking across the entire codebase
- **Package Management**: npm with lockfile for dependency consistency
- **Development Server**: Vite dev server with HMR and error overlay
- **Production Build**: Separate client and server builds with ESM output
- **Database Migrations**: Drizzle Kit for schema management and migrations

# External Dependencies

## Database and Storage

- **Neon Database**: Serverless PostgreSQL database for production deployment
- **Drizzle ORM**: Type-safe database operations with automatic migration support
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## Frontend Libraries

- **React Ecosystem**: React 18, React DOM, React Hook Form for modern React patterns
- **UI Components**: Radix UI primitives providing accessible component foundations
- **Styling**: Tailwind CSS with PostCSS for utility-first styling approach
- **Animation**: Framer Motion for smooth transitions and interactive animations
- **Data Visualization**: Chart.js for expense charts and financial analytics
- **Date Handling**: date-fns for date manipulation and formatting
- **Routing**: Wouter as lightweight alternative to React Router

## Backend Dependencies

- **Express.js**: Web server framework with middleware support
- **TypeScript Tooling**: tsx for development execution, esbuild for production builds
- **Validation**: Zod for runtime type validation and schema definition
- **Development Tools**: Replit-specific plugins for development environment integration

## Development and Build Tools

- **Vite**: Modern build tool with fast HMR and optimized production builds
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for server-side code compilation
- **Drizzle Kit**: Database schema management and migration tooling

The architecture is designed to be scalable and maintainable, with clear separation of concerns and type safety throughout the application stack.