# 🏗️ Architecture & Code Flow

This document explains how the CarePath application is structured and how data flows through the system.

---

## 📊 Application Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Browser                           │
│  ┌───────────────────────────────────────────────┐ │
│  │           React Application                   │ │
│  │  ┌─────────────────────────────────────────┐ │ │
│  │  │      QueryClientProvider               │ │ │
│  │  │  (React Query - Data Management)       │ │ │
│  │  │  ┌───────────────────────────────────┐ │ │ │
│  │  │  │       AuthProvider               │ │ │ │
│  │  │  │  (Context API - User State)      │ │ │ │
│  │  │  │  ┌─────────────────────────────┐ │ │ │ │
│  │  │  │  │      BrowserRouter         │ │ │ │ │
│  │  │  │  │  ┌───────────────────────┐ │ │ │ │ │
│  │  │  │  │  │   Routes              │ │ │ │ │ │
│  │  │  │  │  │  - Login              │ │ │ │ │ │
│  │  │  │  │  │  - Protected wrapper  │ │ │ │ │ │
│  │  │  │  │  │    - AppShell         │ │ │ │ │ │
│  │  │  │  │  │      - Dashboard      │ │ │ │ │ │
│  │  │  │  │  │      - Search         │ │ │ │ │ │
│  │  │  │  │  │      - Book           │ │ │ │ │ │
│  │  │  │  │  │      - Appointments   │ │ │ │ │ │
│  │  │  │  │  │      - Profile        │ │ │ │ │ │
│  │  │  │  │  └───────────────────────┘ │ │ │ │ │
│  │  │  │  └─────────────────────────────┘ │ │ │ │
│  │  │  └───────────────────────────────────┘ │ │ │
│  │  └─────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
           ↕ API Calls (Mock Functions)
┌─────────────────────────────────────────────────────┐
│               Mock API Layer                        │
│  - fetchDoctors()                                   │
│  - fetchAppointments()                              │
│  - fetchRecords()                                   │
│  - fetchVitals()                                    │
│  - bookAppointment()                                │
└─────────────────────────────────────────────────────┘
           ↕ (In production: Real REST/GraphQL)
┌─────────────────────────────────────────────────────┐
│              Backend Server (Future)                │
│  - Database (PostgreSQL, MongoDB, etc.)             │
│  - Authentication (JWT, OAuth)                      │
│  - Business Logic                                   │
└─────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Patterns

### 1. Authentication Flow

```
User enters email/name
       ↓
Login component calls login()
       ↓
AuthContext updates user state
       ↓
localStorage saves user data
       ↓
Navigate to dashboard (or original route)
       ↓
ProtectedRoute checks user state
       ↓
If authenticated: Render page
If not: Redirect to /login
```

**Files involved:**
- [src/pages/Login.jsx](src/pages/Login.jsx)
- [src/context/AuthContext.jsx](src/context/AuthContext.jsx)
- [src/routes/ProtectedRoute.jsx](src/routes/ProtectedRoute.jsx)

---

### 2. Data Fetching Flow (React Query)

```
Component mounts
       ↓
useQuery hook called with queryKey + queryFn
       ↓
React Query checks cache
       ↓
If cached & fresh: Return cached data
If cached & stale: Return cached + refetch in background
If not cached: Show loading → Fetch → Cache result
       ↓
Component renders with data
       ↓
User navigates away
       ↓
Data stays in cache (gcTime: 30 min)
       ↓
User returns
       ↓
Instant load from cache
```

**Example (Dashboard):**
```jsx
const { data: appointments = [], isLoading, isError } = useQuery({
  queryKey: ["appointments"],
  queryFn: fetchAppointments,
});
```

**Benefits:**
- No manual loading state management
- Automatic caching
- Background refetching
- Optimistic updates

---

### 3. Booking Flow (Multi-Step Form)

```
User lands on /book page
       ↓
useReducer initializes form state
       ↓
Step 0: Select doctor
  → User selects → dispatch({ type: "SET_FIELD" })
  → Click Continue → validate() → dispatch({ type: "NEXT" })
       ↓
Step 1: Pick date/time
  → Calendar lazy-loads (Suspense)
  → User selects slot → dispatch({ type: "SET_FIELD" })
  → Click Continue → validate() → dispatch({ type: "NEXT" })
       ↓
Step 2: Patient details
  → User fills form → dispatch({ type: "SET_FIELD" })
  → Click Continue → validate() → dispatch({ type: "NEXT" })
       ↓
Step 3: Review
  → User confirms → mutation.mutate(formData)
       ↓
useMutation sends data to API
       ↓
onSuccess: Update React Query cache optimistically
       ↓
dispatch({ type: "SUBMITTED" })
       ↓
Success screen shown
```

**Key techniques:**
- useReducer for complex state
- Per-step validation
- Focus management with useRef
- Lazy loading (Calendar)
- Optimistic UI update

**File:** [src/pages/Book.jsx](src/pages/Book.jsx)

---

### 4. Route Protection Flow

```
User not logged in
       ↓
Tries to visit /dashboard
       ↓
ProtectedRoute component checks useAuth()
       ↓
user === null
       ↓
<Navigate to="/login" state={{ from: location }} />
       ↓
Login page renders
       ↓
User logs in
       ↓
Check state.from (original route)
       ↓
Navigate to state.from || "/"
       ↓
User lands on /dashboard (original destination)
```

**File:** [src/routes/ProtectedRoute.jsx](src/routes/ProtectedRoute.jsx)

---

## 🧩 Component Hierarchy

```
App
├── AuthProvider (Context)
│   └── QueryClientProvider (React Query)
│       └── BrowserRouter
│           ├── Route: /login
│           │   └── Login
│           └── Route: / (protected)
│               └── ProtectedRoute
│                   └── AppShell
│                       ├── Header (nav + user info)
│                       └── Outlet (current page)
│                           ├── Dashboard
│                           │   ├── Stats cards
│                           │   ├── Appointment card
│                           │   ├── Suspense
│                           │   │   └── VitalsChart (lazy)
│                           │   ├── Lab results list
│                           │   └── Records list
│                           ├── Search
│                           │   ├── Filter form
│                           │   └── Doctor cards
│                           ├── Book
│                           │   ├── Stepper
│                           │   ├── Step 0: Doctor select
│                           │   ├── Step 1: Suspense
│                           │   │   └── Calendar (lazy)
│                           │   ├── Step 2: Patient form
│                           │   ├── Step 3: Review
│                           │   └── Success screen
│                           ├── Appointments
│                           │   ├── Upcoming list
│                           │   └── Past list
│                           └── Profile
│                               ├── Personal details form
│                               ├── Member summary
│                               ├── Records list
│                               └── Labs list
```

---

## 🎯 State Management Strategy

### Global State (Context API)

**What:** User authentication status

**Where:** [src/context/AuthContext.jsx](src/context/AuthContext.jsx)

**Why:** Needed across entire app (nav, protected routes, profile)

**Storage:** localStorage (persists across sessions)

```jsx
{
  user: {
    id: "u_001",
    name: "Asha Patel",
    email: "asha@example.com",
    memberSince: "2024-08-12"
  }
}
```

---

### Server State (React Query)

**What:** Data from API (doctors, appointments, records, etc.)

**Where:** React Query cache

**Why:** 
- Automatic caching
- Background refetching
- Shared across components
- No redux boilerplate

**Example cache structure:**
```jsx
{
  "doctors": [...],
  "appointments": [...],
  "records": [...],
  "vitals": [...],
  "labs": [...]
}
```

---

### Local State (useState/useReducer)

**What:** Component-specific state

**Examples:**
- Form inputs (Search filters, Profile edits)
- UI state (modals, dropdowns - future)
- Multi-step form (Book page with useReducer)

**Where:** Inside components

**Why:** Not needed elsewhere, simple to manage

---

## 📁 File Responsibilities

### Core Entry Points

| File | Responsibility |
|------|---------------|
| [src/main.jsx](src/main.jsx) | App bootstrap, React Query setup, root render |
| [src/App.jsx](src/App.jsx) | Route configuration, auth/query providers |
| [src/index.css](src/index.css) | Global styles, design system |

---

### Context & State

| File | Responsibility |
|------|---------------|
| [src/context/AuthContext.jsx](src/context/AuthContext.jsx) | User authentication state + localStorage |

---

### API Layer

| File | Responsibility |
|------|---------------|
| [src/api/mockDb.js](src/api/mockDb.js) | Mock data (doctors, appointments, etc.) |
| [src/api/api.js](src/api/api.js) | Async functions for React Query |

---

### Layout & Navigation

| File | Responsibility |
|------|---------------|
| [src/components/AppShell.jsx](src/components/AppShell.jsx) | App layout (header, nav, outlet) |
| [src/routes/ProtectedRoute.jsx](src/routes/ProtectedRoute.jsx) | Route guard (redirect if not auth) |

---

### Pages (Route Components)

| File | Responsibility |
|------|---------------|
| [src/pages/Login.jsx](src/pages/Login.jsx) | Auth form, redirect logic |
| [src/pages/Dashboard.jsx](src/pages/Dashboard.jsx) | Overview with stats, appointments, vitals, labs |
| [src/pages/Search.jsx](src/pages/Search.jsx) | Doctor search with filters |
| [src/pages/Book.jsx](src/pages/Book.jsx) | Multi-step booking wizard |
| [src/pages/Appointments.jsx](src/pages/Appointments.jsx) | Upcoming/past appointment lists |
| [src/pages/Profile.jsx](src/pages/Profile.jsx) | User details, records, labs |

---

### Reusable Components

| File | Responsibility |
|------|---------------|
| [src/components/Calendar.jsx](src/components/Calendar.jsx) | Time slot selector (lazy-loaded) |
| [src/components/VitalsChart.jsx](src/components/VitalsChart.jsx) | Simple chart component (lazy-loaded) |

---

## 🔌 API Integration Points

### Current (Mock)

```jsx
// Mock delay simulation
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchDoctors() {
  await wait(300);
  return doctors; // From mockDb
}
```

---

### Future (Real Backend)

```jsx
export async function fetchDoctors(filters) {
  const response = await fetch("https://api.carepath.com/doctors", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${getToken()}`,
    },
    body: JSON.stringify(filters),
  });
  
  if (!response.ok) {
    throw new Error("Failed to fetch doctors");
  }
  
  return response.json();
}
```

**React Query will handle:**
- Loading states
- Error handling
- Caching
- Retries

**No changes needed in components!**

---

## 🧪 Test Architecture

```
Test Files
├── setup.js              → Jest-DOM matchers
├── login.test.jsx        → Login component test
└── search.test.jsx       → Search page test (async)

Test Structure:
1. Wrap component with providers (Auth, Query, Router)
2. Render component
3. Simulate user interactions
4. Assert expected behavior
```

**Example:**
```jsx
render(
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <MemoryRouter>
        <Search />
      </MemoryRouter>
    </AuthProvider>
  </QueryClientProvider>
);

await waitFor(() => expect(screen.getByText(/Dr\. Asha/)).toBeInTheDocument());
```

---

## 🎨 Styling Architecture

### Approach: Utility-First with Custom CSS

**Why not Tailwind?**
- Full control over design system
- No build tool dependency
- Easier to customize
- Better for learning CSS fundamentals

**Structure:**
1. CSS Variables (design tokens)
2. Global resets
3. Component classes
4. Utility classes

**Example:**
```css
:root {
  --primary: #0f6b5b;
  --radius: 18px;
}

.panel {
  background: var(--panel);
  border-radius: var(--radius);
  padding: 22px;
}
```

---

## 🚀 Performance Optimizations

### 1. Code Splitting
- `React.lazy()` for Calendar and VitalsChart
- Suspense boundaries with fallbacks

### 2. Memoization
- `useMemo` for expensive computations (filters, grouping)
- `useCallback` for stable function references (if needed)

### 3. React Query Caching
- Stale-while-revalidate pattern
- Background refetching
- Optimistic updates

### 4. CSS Performance
- GPU-accelerated animations (`transform`, not `left`)
- No images (pure CSS shapes)
- Minimal paint/reflow

---

## 🔒 Security Considerations

### Current (Demo Mode)

✅ No sensitive data stored  
✅ Input sanitization by React (XSS protection)  
✅ localStorage only stores email/name

### Production Additions Needed

- [ ] JWT tokens for API auth
- [ ] HTTPS only
- [ ] CSRF protection
- [ ] Rate limiting
- [ ] Input validation on backend
- [ ] Secure cookie storage (HttpOnly)

---

## 📈 Scalability Considerations

### Current Architecture Supports:
- ✅ Up to 10,000 users (client-side only)
- ✅ Dozens of routes
- ✅ Hundreds of components

### For Larger Scale:
- Add server-side rendering (Next.js, Remix)
- Implement CDN caching
- Split into micro-frontends
- Add backend pagination
- Use Redis for API cache

---

## 🧩 Extension Points

### Easy to Add:

1. **New pages:**
   - Create component in `src/pages/`
   - Add route in `App.jsx`
   - Add nav link in `AppShell.jsx`

2. **New API endpoints:**
   - Add function to `src/api/api.js`
   - Add data to `mockDb.js`
   - Use with `useQuery` in components

3. **New features:**
   - Notifications: Add to AppShell
   - Settings: New page with form
   - Messaging: New page with chat UI

---

## 📚 Key Design Decisions

### Why Context API (not Redux)?
- ✅ Simpler API
- ✅ Built into React
- ✅ Sufficient for auth state
- ✅ React Query handles server state

### Why React Query (not Redux/fetch)?
- ✅ Automatic caching
- ✅ Background refetching
- ✅ Optimistic updates
- ✅ No boilerplate

### Why useReducer (Book form)?
- ✅ Complex state with multiple fields
- ✅ Clear action types
- ✅ Easier to test
- ✅ Predictable updates

### Why Lazy Loading?
- ✅ Smaller initial bundle
- ✅ Faster time to interactive
- ✅ Better user experience

### Why Vite (not CRA)?
- ✅ 10-100x faster dev server
- ✅ Faster builds
- ✅ Simpler config
- ✅ Better DX

---

## 🎓 Learning Path

**Start here:**
1. [src/App.jsx](src/App.jsx) - Understand routing
2. [src/pages/Dashboard.jsx](src/pages/Dashboard.jsx) - See React Query basics
3. [src/pages/Search.jsx](src/pages/Search.jsx) - Learn filtering
4. [src/pages/Book.jsx](src/pages/Book.jsx) - Study complex forms

**Then dive into:**
- [src/context/AuthContext.jsx](src/context/AuthContext.jsx) - Context pattern
- [src/components/AppShell.jsx](src/components/AppShell.jsx) - Layout pattern
- [src/api/api.js](src/api/api.js) - API layer

**Finally explore:**
- [src/index.css](src/index.css) - CSS architecture
- Testing files - Component testing
- Documentation files - Best practices

---

**Now you understand how it all fits together! 🎉**
