# 🎨 Visual Feature Showcase

A visual walkthrough of all features in the CarePath application.

---

## 🏠 Page-by-Page Tour

### 1. Login Page (`/login`)

```
┌─────────────────────────────────────────────┐
│                                             │
│         🔐 Welcome back                     │
│         Sign in to CarePath                 │
│                                             │
│   Access appointments, records, and labs... │
│                                             │
│   ┌─────────────────────────────────────┐  │
│   │ Full name                           │  │
│   │ [Your name_____________]            │  │
│   └─────────────────────────────────────┘  │
│                                             │
│   ┌─────────────────────────────────────┐  │
│   │ Email address                       │  │
│   │ [you@example.com________]           │  │
│   └─────────────────────────────────────┘  │
│                                             │
│   ┌─────────────────────────────────────┐  │
│   │         Continue                    │  │
│   └─────────────────────────────────────┘  │
│                                             │
│   Demo note: any email works. Your session │
│   is saved locally.                         │
│                                             │
└─────────────────────────────────────────────┘
```

**Features:**
- Clean, centered design
- Accessible form labels
- Auto-focus on first field
- Redirects to original route after login
- localStorage persistence

---

### 2. Dashboard (`/`)

```
┌─────────────────────────────────────────────────────────────────┐
│ + CarePath | Appointments & Records                             │
│ ─────────────────────────────────────────────────────────────── │
│ Dashboard  Search  Book  Appointments  Profile    Asha · Logout  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  🌤 Good afternoon, Asha                                        │
│  Your care, organized in one view                               │
│  Track appointments, monitor vitals, and stay on top of labs.   │
│                                                                  │
│  [Find a doctor]  [Book follow-up]                              │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┬──────────────┬──────────────┐
│ Upcoming     │ Medical      │ Lab results  │
│ visits       │ records      │              │
│ 2            │ 4            │ 3            │
│ Next 30 days │ Last 12 mo   │ Latest       │
└──────────────┴──────────────┴──────────────┘

┌─────────────────────────────┬─────────────────────────────┐
│ Upcoming appointment        │ Vitals snapshot             │
│ ─────────────────────       │ ───────────────      [4w]   │
│                             │                             │
│ Dr. Asha Nair               │  ▇                          │
│ Cardiology · Mumbai         │  ▇▇▇                        │
│                             │  ▇▇▇▇                        │
│ 2026-02-10  │  10:15        │  ──────────────────         │
│                             │  Systolic BP (mmHg)         │
└─────────────────────────────┴─────────────────────────────┘

┌─────────────────────────────┬─────────────────────────────┐
│ Latest lab results          │ Medical records             │
│ ──────────────    [Auto]    │ ───────────────    [View]   │
│                             │                             │
│ Vitamin D       28 ng/mL    │ Complete Blood Count        │
│ 2026-01-25                  │ Lotus Heart Center          │
│                             │ Normal                      │
│ LDL Cholesterol  96 mg/dL   │                             │
│ 2026-01-25                  │ HbA1c                       │
│                             │ City Health Hub             │
│ Blood Sugar     102 mg/dL   │ Attention                   │
│ 2026-01-25                  │                             │
└─────────────────────────────┴─────────────────────────────┘
```

**Features:**
- Personalized greeting
- Quick stats overview
- Next appointment highlighted
- Lazy-loaded vitals chart
- Latest lab results
- Medical records preview
- Quick action buttons

---

### 3. Search Page (`/search`)

```
┌─────────────────────────────────────────────────────────┐
│  Find the right doctor                                  │
│  Filter by specialty, location, or search a clinic name │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Search by name or clinic                               │
│  [e.g. cardiology or Lotus_________________]           │
│                                                         │
│  Specialty                    Location                  │
│  [All specialties ▼]          [All locations ▼]        │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Results                                        [5 matches]│
└─────────────────────────────────────────────────────────┘

┌──────────────────────┬──────────────────────┬─────────┐
│ Dr. Asha Nair        │ Dr. Rohan Mehta      │ ...     │
│ Cardiology · Mumbai  │ Dermatology · Delhi  │         │
│ Lotus Heart · 12 yrs │ SkinSpace · 9 yrs    │         │
│                      │                      │         │
│ 4.9★  Next: Feb 10   │ 4.7★  Next: Feb 11   │         │
│                      │                      │         │
│ [Book appointment]   │ [Book appointment]   │         │
└──────────────────────┴──────────────────────┴─────────┘
```

**Features:**
- Real-time filtering
- Search by name, clinic, specialty, location
- Doctor cards with ratings, experience, availability
- "Book appointment" CTA pre-fills booking form
- Placeholder data for smooth transitions

---

### 4. Book Page (`/book`)

```
┌─────────────────────────────────────────────────────────┐
│  Book an appointment                                    │
│  Complete the steps below. Progress saved as you go.    │
└─────────────────────────────────────────────────────────┘

┌──────────┬──────────┬──────────┬──────────┐
│ ➊ Doctor │ ➋ Date   │ ➌ Patient│ ➍ Review │
│  Active  │          │          │          │
└──────────┴──────────┴──────────┴──────────┘

┌─────────────────────────────────────────────────────────┐
│  Step 1: Select doctor                                  │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │ [Dr. Asha Nair · Cardiology ▼]                 │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │ Dr. Asha Nair                                  │   │
│  │ Cardiology · Mumbai                            │   │
│  │ Lotus Heart Center · 12 yrs                    │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
│              [Back]              [Continue →]          │
└─────────────────────────────────────────────────────────┘

... (steps 2, 3, 4 follow similar pattern)

Step 2: Date & Time
│  [2026-02-10__________]
│  
│  Available time slots
│  ┌─────┬─────┬─────┬─────┐
│  │09:30│10:15│11:00│16:30│ (lazy-loaded Calendar)
│  └─────┴─────┴─────┴─────┘

Step 3: Patient Details
│  Patient name:  [_______________]
│  Phone number:  [_______________]
│  Reason:        [_______________]

Step 4: Review
│  Doctor: Dr. Asha Nair · Cardiology
│  Date & time: 2026-02-10 · 10:15
│  Patient: Asha Patel · +91 90000 12345
│  Reason: Follow-up
│
│  [Confirm booking]
```

**Features:**
- 4-step wizard with visual progress
- Per-step validation
- Focus management (auto-focus on step change)
- Lazy-loaded calendar component
- Review step before submission
- Success confirmation
- Optimistic UI update

---

### 5. Appointments Page (`/appointments`)

```
┌─────────────────────────────────────────────────────────┐
│  Appointments                                           │
│  Review upcoming visits and your appointment history    │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Upcoming                                          [1]  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ Dr. Asha Nair                    2026-02-10             │
│ Cardiology · Mumbai                 10:15      [Upcoming]│
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Past visits                                       [1]  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ Dr. Rohan Mehta                  2026-01-14             │
│ Dermatology · Delhi                12:30     [Completed] │
└─────────────────────────────────────────────────────────┘
```

**Features:**
- Grouped by upcoming vs. past
- Auto-sorted by date
- Status pills (Upcoming, Completed)
- Clean, scannable layout

---

### 6. Profile Page (`/profile`)

```
┌─────────────────────────────────────────────────────────┐
│  Profile & settings                          [Logout]   │
│  Manage your details and see care history               │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────┬─────────────────────────────┐
│ Personal details            │ Member summary              │
│                             │                             │
│ Full name                   │ Member since                │
│ [Asha Patel_____]           │ 2024-08-12                  │
│                             │                             │
│ Email                       │ Records on file             │
│ [asha@example.com] (locked) │ 4                           │
│                             │                             │
│ Phone                       │ Lab results                 │
│ [+91 90000 12345]           │ 3                           │
│                             │                             │
│ Address                     │                             │
│ [402, Parkview_]            │                             │
│                             │                             │
│ [Save updates]              │                             │
└─────────────────────────────┴─────────────────────────────┘

┌─────────────────────────────┬─────────────────────────────┐
│ Medical records    [Last 12 mo]│ Lab highlights     [Jan 26]│
│                             │                             │
│ Complete Blood Count        │ Vitamin D                   │
│ Lotus Heart Center          │ 2026-01-25                  │
│ Normal                      │ Low                         │
│                             │                             │
│ HbA1c                       │ LDL Cholesterol             │
│ City Health Hub             │ 2026-01-25                  │
│ Attention                   │ Normal                      │
└─────────────────────────────┴─────────────────────────────┘
```

**Features:**
- Editable personal details
- Member stats summary
- Medical records archive
- Lab highlights with trends
- Clean, organized layout

---

## 🎨 Design System Showcase

### Color Palette

```
┌─────────────┬─────────────┬─────────────┬─────────────┐
│ Primary     │ Accent      │ Text        │ Muted       │
│ #0f6b5b     │ #e2a13c     │ #1c2427     │ #5f6b73     │
│ Buttons,    │ Highlights, │ Body text,  │ Secondary   │
│ links       │ charts      │ headings    │ labels      │
└─────────────┴─────────────┴─────────────┴─────────────┘

┌─────────────┬─────────────┬─────────────┬─────────────┐
│ Background  │ Surface     │ Panel       │ Border      │
│ #f5f1ea     │ #fffdf8     │ #ffffff     │ #ece4d8     │
│ Base layer  │ Elevated    │ Cards       │ Dividers    │
└─────────────┴─────────────┴─────────────┴─────────────┘
```

### Typography

```
Headings:    Fraunces (serif, elegant)
             "Your care, organized"

Body text:   IBM Plex Sans (sans-serif, readable)
             "Track appointments, monitor vitals..."

Eyebrow:     UPPERCASE, SMALL
             "GOOD AFTERNOON, ASHA"

Subtle:      Gray, smaller
             "Next 30 days"
```

### Spacing

```
Panel padding:    22px
Card gap:         16-20px
Section gap:      24px
Form field gap:   14px
Button padding:   10px 18px
```

### Radius

```
Buttons:     999px (pill shape)
Cards:       18px (rounded)
Inputs:      10px
Panels:      18px
```

---

## 📱 Responsive Behavior

### Desktop (>900px)

```
┌────────────────────────────────────────────┐
│  Logo  Nav  Nav  Nav  Nav  Nav    User     │
├────────────────────────────────────────────┤
│                                            │
│  ┌──────────────┬──────────────┐          │
│  │   Panel 1    │   Panel 2    │          │
│  └──────────────┴──────────────┘          │
│                                            │
│  ┌──────────────┬──────────────┐          │
│  │   Panel 3    │   Panel 4    │          │
│  └──────────────┴──────────────┘          │
│                                            │
└────────────────────────────────────────────┘
```

### Tablet/Mobile (<900px)

```
┌──────────────┐
│    Logo      │
│    Nav       │
│    User      │
├──────────────┤
│              │
│ ┌──────────┐ │
│ │ Panel 1  │ │
│ └──────────┘ │
│              │
│ ┌──────────┐ │
│ │ Panel 2  │ │
│ └──────────┘ │
│              │
│ ┌──────────┐ │
│ │ Panel 3  │ │
│ └──────────┘ │
│              │
└──────────────┘
```

---

## 🎯 Interactive States

### Buttons

```
Default:   [Continue]
Hover:     [Continue]  (darker)
Focus:     [Continue]  (outline ring)
Disabled:  [Continue]  (grayed out, no cursor)
Loading:   [Confirming...]  (disabled + text change)
```

### Links

```
Default:   Dashboard
Hover:     Dashboard (underline)
Active:    Dashboard (teal background)
Focus:     Dashboard (outline ring)
```

### Form Inputs

```
Default:   [_______________]  (border)
Focus:     [_______________]  (blue ring)
Error:     [_______________]  (red text + message)
Valid:     [_______________]  (normal)
Disabled:  [_______________]  (gray bg)
```

---

## ♿ Accessibility Features

### Keyboard Navigation

```
Tab       → Move to next interactive element
Shift+Tab → Move to previous
Enter     → Activate button/link
Space     → Activate button
Escape    → Close modal (future)
```

### Screen Reader Experience

```
"Skip to content" link appears on first Tab
Landmarks: <nav>, <main>, <section>
Headings: Proper h1 → h2 → h3 hierarchy
Forms: Every input has a label
Status: "Loading appointments..." (role="status")
Errors: "Error loading data" (role="alert")
Lists: role="list" on grids
```

### Focus Indicators

```
All interactive elements have visible focus outlines
Color: Primary teal with opacity
Width: 2px solid
No focus-invisible hidden states
```

---

## 🎬 User Flows

### Flow 1: Login → View Dashboard

```
User visits app
       ↓
Redirected to /login
       ↓
Enters name + email
       ↓
Clicks "Continue"
       ↓
Saved to localStorage
       ↓
Redirected to /
       ↓
Dashboard loads with data
```

### Flow 2: Search → Book Appointment

```
User clicks "Search" nav link
       ↓
Search page loads with all doctors
       ↓
User filters by "Cardiology" + "Mumbai"
       ↓
Results update instantly (React Query)
       ↓
User clicks "Book appointment" on Dr. Asha
       ↓
Redirected to /book?doctorId=d_001
       ↓
Doctor pre-selected in form
       ↓
User completes 4 steps
       ↓
Submits booking
       ↓
Optimistic update to cache
       ↓
Success message shown
       ↓
Redirects to /appointments
       ↓
New appointment appears in "Upcoming"
```

### Flow 3: Logout → Try Protected Route

```
User clicks "Logout"
       ↓
Context clears user state
       ↓
localStorage cleared
       ↓
Redirected to /login
       ↓
User manually types /dashboard in URL
       ↓
ProtectedRoute checks auth
       ↓
No user found
       ↓
Redirect to /login with state
       ↓
After login, redirect back to /dashboard
```

---

## 🧩 Component Composition

### Example: Dashboard Page

```
Dashboard
├── Hero section
│   ├── Greeting text
│   ├── Description
│   └── Action buttons (Link components)
├── Stats grid
│   ├── Stat card (Upcoming)
│   ├── Stat card (Records)
│   └── Stat card (Labs)
├── Grid row 1
│   ├── Panel (Next appointment)
│   │   ├── Header
│   │   ├── Appointment card
│   │   └── Link to all
│   └── Panel (Vitals)
│       ├── Header
│       ├── Suspense boundary
│       └── VitalsChart (lazy)
└── Grid row 2
    ├── Panel (Lab results)
    │   ├── Header
    │   └── List of labs
    └── Panel (Records)
        ├── Header
        └── List of records
```

---

## 🎨 Animation Examples

### Page Transitions

```css
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Applied to all pages */
.page {
  animation: rise 500ms ease-out;
}
```

**Result:** Smooth fade-up when navigating between pages

### Button Hover

```css
.primary:hover {
  background: var(--primary-dark);
}

/* Smooth color transition */
.primary {
  transition: background 200ms;
}
```

**Result:** Smooth color darkening on hover

---

## 📊 Data Flow Visualization

### React Query Cache Structure

```
React Query Cache
├── ["appointments"]
│   └── [
│       { id: "a_001", doctor: "Dr. Asha", ... },
│       { id: "a_002", doctor: "Dr. Rohan", ... }
│     ]
├── ["doctors", { specialty: "Cardiology", location: "Mumbai" }]
│   └── [
│       { id: "d_001", name: "Dr. Asha", ... }
│     ]
├── ["records"]
│   └── [ ... ]
├── ["vitals"]
│   └── [ ... ]
└── ["labs"]
    └── [ ... ]
```

---

**This is your complete visual guide to CarePath! 🎉**

Use this as a reference when:
- Explaining the app to others
- Planning new features
- Understanding the design system
- Troubleshooting layout issues

**Happy building! 🚀**
