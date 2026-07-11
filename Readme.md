<h1 align="center">🛡️ Security System Bundle Builder</h1>

<p align="center">
  <strong>An interactive multi-step bundle builder for configuring custom security camera systems</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Chakra%20UI-3.36-319795?style=flat" alt="Chakra UI" />
  <img src="https://img.shields.io/badge/Vite-8.1-646CFF?style=flat&logo=vite" alt="Vite" />
</p>

---

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Architecture](#architecture)
- [Backend Information](#backend-information)
- [Project Structure](#project-structure)
- [Design Decisions](#design-decisions)
- [Preview](#preview)

---

## 🚀 Getting Started

### **Prerequisites**

- Node.js (v18 or higher recommended)
- npm or yarn

### **Installation & Running**

#### **Option 1: With Backend** (Recommended)

1. **Start the Backend Server**

   ```bash
   cd server
   npm install
   node server.js
   ```

   The server will start on `http://localhost:3001`

2. **Start the Frontend** (In a new terminal)
   ```bash
   cd client
   npm install
   npm run dev
   ```
   The app will open at `http://localhost:5173`

#### **Option 2: Without Backend** (Fallback Mode)

If you don't want to run the backend, the app will automatically use fallback data:

```bash
cd client
npm install
npm run dev
```

The app detects backend unavailability and seamlessly switches to local JSON data with `localStorage` persistence.

### **Build for Production**

```bash
cd client
npm run build
npm run preview
```

---

## 🛠️ Tech Stack

### **Frontend**

- **React 19.2** - Modern UI library with latest features
- **TypeScript 6.0** - Type-safe development
- **Chakra UI 3.36** - Accessible component library
- **Vite 8.1** - Lightning-fast build tool
- **TanStack Query (React Query) 5.101** - Powerful data fetching and state management

### **Backend** (Optional)

- **Node.js** with **Express 5.2**
- **CORS** enabled for cross-origin requests
- Simple REST API for product data

---

## ✨ Features

### 🎨 **Pixel-Perfect Design Implementation**

- Faithful recreation of Figma design
- Precise spacing, typography, and color matching
- Responsive layout from desktop to mobile

### 🔄 **Dynamic State Management**

- Real-time synchronization between builder and review panel
- Variant-specific quantity tracking (e.g., separate counts for red vs. blue cameras)
- Accordion navigation with "N selected" counters

### 🎨 **Advanced Variant System**

- Color/variant selector for products with multiple options
- Independent quantity tracking per variant
- Each variant appears as a separate line item in the review panel

### 💾 **Persistent Configuration**

- "Save my system for later" functionality
- Client-side persistence using `localStorage`
- Configuration restores perfectly after page reload

### 🔌 **Flexible Data Architecture**

- Works seamlessly **with or without** backend
- Automatic fallback to local JSON data if backend is unavailable
- Data-driven rendering (no hardcoded product markup)

### 🛡️ **Production-Ready Code Quality**

- **Error Boundary** - Graceful error handling with user-friendly UI
- **Loading States** - Smooth loading experiences
- **TypeScript** - Full type safety
- **Performance Optimized** - Memoization and efficient re-renders

---

## 🏗️ Architecture

### **State Management Strategy**

- **React Context** (`BuilderContext`) - Global state for selected products, quantities, and variants
- **TanStack Query** - Server state management and caching for product data
- **localStorage** - Persistence layer for user configurations

### **Component Structure**

- **Modular Components** - Each component is self-contained and reusable
- **Separation of Concerns** - Business logic separated from presentation
- **Custom Hooks** - `useProductsData` for data fetching with fallback logic

### **Backend Design**

The backend is intentionally **simple and minimal**:

- Single Express server serving JSON data
- No authentication or user management
- Built as a learning exercise with AI assistance
- **Note**: If deployed (e.g., Vercel), all users share the same backend instance

---

## � Backend Information

### **Implementation Details**

- **Purpose**: Serve product catalog data via REST API
- **Complexity**: Intentionally minimal - built for demonstration purposes
- **AI-Assisted**: Created with AI assistance as a learning exercise
- **Endpoints**:
  - `GET /api/products` - Returns all product data
  - `GET /api/config` - Returns saved system configuration
  - `POST /api/config` - Saves system configuration

### **Deployment Considerations**

⚠️ **Important**: If deployed (e.g., on Vercel), the backend operates as a **single shared instance**:

- No user authentication
- No per-user data isolation
- All users see and modify the same configuration
- Suitable for demo/prototype purposes only

For a production deployment, you would need:

- User authentication
- Database with per-user records
- Proper API security

---

## 📁 Project Structure

```
bundle-builder/
├── client/                    # Frontend application
│   ├── src/
│   │   ├── assets/           # Images, icons
│   │   ├── components/       # React components
│   │   │   ├── AccordionStep/
│   │   │   ├── ProductCard/
│   │   │   ├── Summary/
│   │   │   ├── VariantSelector/
│   │   │   ├── QuantityStepper/
│   │   │   ├── ErrorBoundary/  # Error handling
│   │   │   └── Toaster/        # Notifications
│   │   ├── context/          # React Context (BuilderContext)
│   │   ├── hooks/            # Custom hooks (useProductsData)
│   │   ├── pages/            # Page components
│   │   ├── types/            # TypeScript types
│   │   ├── utils/            # Utility functions
│   │   └── data/             # Fallback JSON data
│   └── package.json
│
└── server/                    # Backend API (optional)
    ├── server.js             # Express server
    ├── data/                 # Product catalog
    └── package.json
```

---

## 🎓 Design Decisions

### **Why Chakra UI?**

- Accessible components out of the box
- Excellent TypeScript support
- Flexible theming system
- Rapid development without sacrificing quality

### **Why TanStack Query?**

- Simplifies data fetching and caching
- Built-in loading and error states
- Perfect for handling backend fallback logic

### **Why Context + localStorage?**

- Simple persistence solution without database complexity
- Instant save/restore functionality
- No backend dependency for persistence

### **Error Boundary Implementation**

- Prevents full app crashes
- Provides user-friendly error UI
- Logs errors for debugging

### **Performance Optimizations**

- Memoized expensive calculations
- Efficient re-render prevention
- Optimized image assets
- Code splitting where beneficial

---

## 🎥 Preview

### **Key Interactions**

✅ **Multi-step accordion** - Navigate through configuration steps  
✅ **Variant selection** - Choose colors/variants with independent quantities  
✅ **Live updates** - Review panel updates in real-time  
✅ **Quantity steppers** - Synced between cards and review panel  
✅ **Save & restore** - Persist configuration across sessions  
✅ **Responsive design** - Works on desktop, tablet, and mobile

### **What's Working**

- ✅ All design specifications implemented
- ✅ Variant-specific quantity tracking
- ✅ Live review panel with calculations
- ✅ localStorage persistence
- ✅ Backend fallback mechanism
- ✅ Error boundary protection
- ✅ Fully responsive layout

---

## 📝 Notes

### **What's Completed** ✅

- ✅ Pixel-perfect design implementation
- ✅ Full variant system with separate quantity tracking
- ✅ Live review panel with real-time updates
- ✅ Accordion navigation with step tracking
- ✅ "Save my system for later" functionality
- ✅ Data-driven architecture (JSON-based)
- ✅ Optional backend with fallback to local data
- ✅ Error boundary implementation
- ✅ Responsive design (desktop to mobile)
- ✅ TypeScript throughout

### **What I Would Add With More Time** ⏱️

#### **Testing**

I wanted to implement comprehensive testing but prioritized completing all the core functionality first:

- **Unit tests** for utility functions and hooks using Jest
- **Component tests** with React Testing Library
- **Integration tests** for the complete user flow (selecting products → saving → restoring)
- **E2E tests** with Playwright or Cypress for critical paths

#### **Deployment**

I planned to deploy the project but ran into the authentication challenge:

- **Frontend**: Could easily deploy to Vercel/Netlify
- **Backend**: The simple Express server doesn't have user authentication, meaning all users would share the same configuration if deployed
- **Solution needed**: Would require adding user auth (JWT/OAuth) and a database (PostgreSQL/MongoDB) to make it production-ready

#### **Other Improvements I Considered**

- **Animations**: Smooth transitions between accordion steps and cart updates
- **Performance monitoring**: Bundle size analysis and lazy loading optimization

---

<p align="center">
  Built with ❤️ for the Frontend Take-Home Assignment
</p>
