# Edu2Jobs - Education to Job Recommendation Platform

A production-ready frontend application built with Next.js that provides AI-powered job role recommendations based on education profiles.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (Glassmorphism UI)
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Notifications**: Sonner

## Project Structure

```
├── app/
│   ├── (routes)
│   │   ├── page.tsx              # Landing page
│   │   ├── auth/                 # Authentication (login/signup)
│   │   ├── dashboard/            # User dashboard
│   │   └── admin/                # Admin dashboard
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                       # Shadcn UI components
│   ├── admin/                    # Admin-specific components
│   ├── education-form.tsx
│   ├── prediction-results.tsx
│   └── ...
├── lib/
│   ├── api.ts                    # Centralized API layer
│   ├── services.ts               # All API services (auth, prediction, admin)
│   ├── types.ts                  # TypeScript interfaces
│   └── utils.ts
└── store/
    └── auth-store.ts             # Zustand auth store
```

## Features

### User Dashboard
- Education profile form with dynamic certification fields
- Real-time career predictions with confidence scores
- Interactive charts (pie, bar, line)
- Recent predictions history
- Role-based access control

### Admin Dashboard
- Platform statistics (users, predictions, metrics)
- Global analytics and charts
- User management table
- Admin activity logs
- Model retraining controls
- Dataset upload functionality

### Authentication
- Email/password login and signup
- Google OAuth (UI ready for backend integration)
- JWT-based authentication
- Role-based access control (ROLE_USER, ROLE_ADMIN)
- Persistent sessions with Zustand

### Architecture Highlights

**API-First Design**
- All API calls go through centralized `lib/api.ts`
- Service layer with typed request/response DTOs
- Mock services ready to swap with real backend
- Environment variable configuration

**Authentication Flow**
- JWT-ready implementation
- Google OAuth UI (ready for backend integration)
- Role-based route protection (ROLE_USER, ROLE_ADMIN)
- Persistent auth state with Zustand

**Type Safety**
- Full TypeScript coverage
- Zod schema validation for forms
- Typed API responses

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm package manager

### Installation & Setup

After downloading the ZIP file from v0:

#### 1. Extract the ZIP File

Extract the downloaded ZIP file to your desired location.

#### 2. Navigate to Project Directory

```bash
cd edu2jobs
```

#### 3. Install Dependencies

Choose your preferred package manager:

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

#### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Create .env.local file
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id
```

**Note**: For development without a backend, you can leave `NEXT_PUBLIC_API_URL` as is. The app uses mock services by default.

#### 5. Run Development Server

```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

#### 6. Try the Application

**Option 1: Create a New Account**
- Click "Don't have an account? Sign up" on the auth page
- Fill in your name, email, and password
- Click "Create account"
- You'll be automatically logged in as a regular user

**Option 2: Use Test Accounts**

**User Account**
- Email: user@edu2jobs.com
- Password: password

**Admin Account**
- Email: admin@edu2jobs.com
- Password: password

### Building for Production

```bash
# Build the application
npm run build

# Start the production server
npm start
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## Backend Integration

The application is built API-first and currently uses mock services. To connect to your Spring Boot backend:

### 1. Update Service Layer

Replace mock implementations in `lib/services.ts`:

```typescript
// lib/services.ts
export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await api.post("/api/auth/login", data)
    return response.data
  },
  
  async signup(data: SignupRequest): Promise<AuthResponse> {
    const response = await api.post("/api/auth/register", data)
    return response.data
  },
  // ... other methods
}
```

### 2. Configure API Base URL

Update `.env.local` with your backend URL:

```env
NEXT_PUBLIC_API_URL=https://your-backend-api.com
# or for local development
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### 3. Backend API Endpoints

Your Spring Boot backend should implement these endpoints:

**Authentication**
- `POST /api/auth/login` - Email/password login
- `POST /api/auth/register` - New user registration
- `POST /api/auth/google` - Google OAuth verification
- `POST /api/auth/logout` - User logout

**Predictions**
- `POST /api/predictions` - Create new prediction
- `GET /api/predictions` - Get user's predictions

**Admin**
- `GET /api/admin/stats` - Platform statistics
- `GET /api/admin/users` - All users
- `GET /api/admin/logs` - Admin activity logs
- `POST /api/admin/retrain` - Trigger model retraining
- `POST /api/admin/upload` - Upload training dataset

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:

```bash
npm run dev -- -p 3001
```

### Dependencies Installation Issues

If you encounter issues installing dependencies:

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Build Errors

If you encounter build errors:

```bash
# Clean Next.js cache
rm -rf .next

# Rebuild
npm run build
```

## License

MIT
