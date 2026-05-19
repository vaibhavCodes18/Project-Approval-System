# Project Hub: Frontend (React)

A high-performance, modern React application built with Vite and Tailwind CSS. It provides a premium, responsive interface for students and faculty to manage project workflows seamlessly.

## 🚀 Key Features

- **Dynamic Dashboards**: Auto-adjusting UI for Student, Guide, and HOD roles.
- **Real-time Feedback**: Interactive project status tracking and member management.
- **Premium Aesthetics**: Dark-mode support, HSL-based design system, and glassmorphism.
- **Smooth UX**: Framer Motion powered micro-interactions and transitions.
- **Type-safe Data Fetching**: Robust state management using TanStack Query (React Query).

---

## 🛠️ Technology Stack

- **Framework**: [React.js](https://reactjs.org/) (Vite)
- **State Management**: React Context (Auth) & React Query (Server state)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **UI Components**: Radix UI, Material UI Icons, Lucide React
- **Validation**: React Hook Form + Zod
- **Networking**: Axios-like fetch patterns with interceptors for JWT token rotation

---

## 📂 Project Structure

```text
src/
├── components/         # Reusable atomic UI components and role-specific dashboard views.
├── context/            # AuthContext for global session and user state.
├── hooks/              # Custom hooks for fetching Projects, Users, and Dashboards.
├── lib/                # Utility configurations (Tailwind-merge, clsx).
├── pages/              # Routing pages (Login, Signup, Project Details).
├── services/           # Centralized apiService for backend communication.
└── index.css           # Global design tokens and tailwind base/components/utilities.
```

---

## 🎨 Design System

The application uses a consistent design token system defined in `index.css`:
- **Primary Color**: `hsl(217 91% 50%)` (Modern Blue)
- **Accent Color**: `hsl(262 83% 58%)` (Vibrant Purple)
- **Background**: Soft dark/light tones with high contrast for readability.
- **Typography**: Inter for body text, Space Grotesk for display/headings.

---

## ⚙️ Setup & Development

### Prerequisites
- Node.js 18.x or later
- npm or yarn

### Installation
```bash
# Install dependencies
npm install
```

### Development Server
```bash
# Starts Vite dev server with hot reload
npm run dev
```

The application will be running at: `http://localhost:5173`

---

## 📡 API Integration

The frontend communicates with the backend via a centralized `apiService`.
- **Base URL**: `http://localhost:8080/api/v1`
- **Authentication**: Automatically attaches JWT Bearer tokens to requests.
- **Interceptors**: Includes logic to automatically refresh tokens using cookies when a 401 error is encountered.
