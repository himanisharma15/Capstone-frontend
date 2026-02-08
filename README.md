# 🏥 CarePath – Healthcare Appointment & Records Portal

> A complete, production-ready patient portal built with **React 19**, **React Router v7**, and **React Query v5**.  
> Project created by: Senior React Engineer & Product Designer

---

## 🎯 Project Overview

**CarePath** is a capstone-level healthcare web application that enables patients to:

- 🔍 **Search doctors** by specialty, location, or name
- 📅 **Book appointments** with a multi-step accessible form
- 🗓 **View appointments** (upcoming and past)
- 🩺 **Access medical records**, lab results, and vitals
- 🔐 **Authenticate** using Context API (session saved locally)
- ⚡ **Lazy load** heavy components (calendar, charts) for optimal performance

All routes are protected, data is cached using **React Query**, and the UI is fully responsive with ARIA labels for accessibility.

---

## 📂 Project Structure

```
HealthcareAppointment/
├── src/
│   ├── main.jsx                # Entry point with QueryClientProvider
│   ├── App.jsx                 # Root component with routes
│   ├── index.css               # Global styles with custom theme
│   ├── api/
│   │   ├── mockDb.js           # Mock data (doctors, appointments, etc.)
│   │   └── api.js              # API functions for React Query
│   ├── components/
│   │   ├── AppShell.jsx        # Layout with nav, header, and outlet
│   │   ├── Calendar.jsx        # Lazy-loaded slot selector
│   │   └── VitalsChart.jsx     # Lazy-loaded vitals chart
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication context with localStorage
│   ├── pages/
│   │   ├── Login.jsx           # Accessible login form
│   │   ├── Dashboard.jsx       # Overview with stats and widgets
│   │   ├── Search.jsx          # Doctor search with filters
│   │   ├── Book.jsx            # Multi-step booking form with validation
│   │   ├── Appointments.jsx    # Upcoming and past appointments
│   │   └── Profile.jsx         # User details, records, and labs
│   ├── routes/
│   │   └── ProtectedRoute.jsx  # Route guard with redirect
│   └── test/
│       ├── setup.js            # Test environment setup
│       ├── login.test.jsx      # Login component test
│       └── search.test.jsx     # Search page test
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite + Vitest config
└── README.md                   # This file
```

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- A modern browser (Chrome, Firefox, Edge, Safari)

### Installation

1. **Clone the repo** or navigate to the project folder:
   ```bash
   cd HealthcareAppointment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit:
   ```
   http://localhost:5173
   ```

5. **Login** with any email and name (demo mode, no backend required).

### Build for Production

```bash
npm run build
npm run preview
```

### Run Tests

```bash
npm test
```

---

## 🧪 Technical Stack

| Technology          | Purpose                                    |
|---------------------|--------------------------------------------|
| React 19            | UI library with latest hooks and features  |
| React Router v7     | Client-side routing with nested routes     |
| React Query v5      | Data fetching, caching, and mutations      |
| Vite                | Lightning-fast dev server and build tool   |
| Vitest              | Unit testing with jsdom                    |
| Testing Library     | Accessible component testing               |

---

## 🎨 Key Features Implemented

### ✅ Authentication

- Context API for global user state
- LocalStorage persistence
- Protected routes with redirect-to-login
- Post-login redirect back to the original route

### ✅ Data Fetching with React Query

- All API calls use `useQuery` and `useMutation`
- Stale-While-Revalidate caching (3 min stale time)
- Optimistic UI updates on booking mutation
- Placeholder data for smooth filter transitions
- Loading and error states on every query

### ✅ Multi-step Booking Form

- `useReducer` for complex form state
- Inline validation per step
- Focus management with `useRef` on step change
- Review step before submit
- Lazy-loaded Calendar component for slot selection

### ✅ Accessibility

- Skip-to-content link
- ARIA labels and roles (`role="status"`, `aria-live`, etc.)
- Keyboard navigation support
- Focus indicators on all interactive elements
- Semantic HTML (`<nav>`, `<main>`, `<article>`)

### ✅ Performance Optimizations

- Lazy loading for Calendar and VitalsChart
- React Query caching reduces API calls
- Suspense boundary for code splitting
- useMemo for expensive filter computations

### ✅ Responsive Design

- Mobile-first CSS Grid & Flexbox
- Adaptive navigation for small screens
- Touch-friendly buttons and forms

---

## 📁 Pages Overview

### 1. **Login** (`/login`)

- Unauthenticated-only route
- Captures name + email
- Redirects to Dashboard or the protected route the user tried to access

### 2. **Dashboard** (`/`)

- Stats: upcoming visits, records, lab results
- Next appointment card
- Lazy-loaded Vitals chart
- Quick links to Search and Book

### 3. **Search** (`/search`)

- Filter doctors by specialty, location, or search query
- Results update dynamically with React Query
- "Book appointment" CTA links to booking page with pre-filled doctor

### 4. **Book** (`/book`)

- 4-step wizard: Doctor → Date/Time → Patient details → Review
- Lazy-loaded Calendar for time slot selection
- Validation on each step
- Mutation to add appointment to cache
- Success confirmation with reset button

### 5. **Appointments** (`/appointments`)

- Grouped: Upcoming vs. Past
- Sorted by date/time
- Status pills (Upcoming, Completed)

### 6. **Profile** (`/profile`)

- Personal details (name, email, phone, address)
- Member summary (member since, record count, lab count)
- Medical records and lab highlights

---

## 🧩 Code Highlights

### React Query Setup

```jsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 3,  // 3 minutes
      gcTime: 1000 * 60 * 30,    // 30 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
```

### Protected Routes

```jsx
export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
}
```

### Lazy Loading

```jsx
const Calendar = lazy(() => import("../components/Calendar"));

<Suspense fallback={<p>Loading calendar...</p>}>
  <Calendar slots={slots} selectedTime={time} onSelect={setTime} />
</Suspense>
```

### Focus Management

```jsx
const focusRef = useRef(null);
useEffect(() => {
  focusRef.current?.focus();
}, [step]);
```

---

## 🔎 Testing

Tests are written with **Vitest** + **Testing Library**.

- **Login test**: Verifies input population and button state
- **Search test**: Checks doctor data rendering after async load

Run tests:

```bash
npm test
```

---

## 🌟 Optional Enhancements (TODO)

- [ ] Email/SMS notification simulation on booking
- [ ] Offline mode using React Query's cache persistence
- [ ] Advanced calendar UI with date picker
- [ ] PDF download for lab reports
- [ ] Dark mode toggle
- [ ] Real backend integration (REST/GraphQL)

---

## 🧑‍💻 Development Notes

- All functional components use Hooks only (no class components)
- Forms managed with `useState` and `useReducer`
- Side effects handled with `useEffect`
- Conditional rendering for loading/error states on every data fetch
- Clean code with comments explaining logic

---

## 🎓 Learning Outcomes

By studying this project, you'll learn:

- ✅ React 19 features (StrictMode, concurrent rendering)
- ✅ React Router v7 nested and protected routes
- ✅ React Query advanced patterns (caching, mutations, optimistic updates)
- ✅ Accessible form design with validation and focus management
- ✅ Lazy loading and code splitting
- ✅ Modern CSS layout with Grid and Flexbox
- ✅ Component testing with Vitest and Testing Library

---

## 📜 License

This project is for educational purposes. Feel free to use, modify, and share!

---

## 🙌 Credits

Built as a capstone-level demo by a Senior React Engineer & Product Designer.  
**CarePath** © 2026

---

**Made with ❤️ using React, Vite, and modern web standards.**
