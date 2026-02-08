# 🚀 Quick Start Guide

Get up and running with CarePath in 5 minutes!

---

## ⚡ Installation

```bash
cd HealthcareAppointment
npm install
npm run dev
```

Open http://localhost:5173

---

## 🔑 Login

**Any email works!** This is a demo app.

Example:
- Name: `Asha Patel`
- Email: `asha@example.com`

Click "Continue" → You're in!

---

## 🧭 Navigation Guide

### 1. Dashboard (Home)
- See upcoming appointments
- View vitals chart
- Check lab results
- Quick access to search & book

### 2. Search
- Filter doctors by:
  - Specialty (Cardiology, Dermatology, etc.)
  - Location (Mumbai, Delhi, Bengaluru, etc.)
  - Search by name or clinic
- Click "Book appointment" on any doctor

### 3. Book
**4-step wizard:**
1. Select doctor (or pre-filled from search)
2. Pick date & time slot
3. Enter patient details
4. Review & confirm

**Success!** Your appointment is saved.

### 4. Appointments
- **Upcoming:** Future appointments
- **Past:** Completed visits
- Auto-sorted by date

### 5. Profile
- Your personal details
- Member summary stats
- Medical records archive
- Latest lab results

---

## 🧪 Try These Features

### Test React Query Caching
1. Go to Dashboard
2. Navigate to Appointments
3. Go back to Dashboard
4. **Notice:** Data loads instantly (cached!)

### Test Lazy Loading
1. Open DevTools → Network tab
2. Go to Dashboard
3. **Look:** VitalsChart.jsx loads only when needed
4. Go to Book page
5. **Look:** Calendar.jsx loads in step 2

### Test Form Validation
1. Go to Book page
2. Try clicking "Continue" without selecting a doctor
3. **See:** Inline error message
4. Select doctor, click Continue
5. Try submitting without date/time
6. **See:** Per-step validation

### Test Protected Routes
1. Logout from Profile
2. Try visiting http://localhost:5173/dashboard
3. **See:** Redirect to login
4. After login, **see:** Redirect back to dashboard

---

## 🎨 UI Tour

### Color System
- **Teal (Primary):** Buttons, links, headers
- **Gold (Accent):** Chart bars, highlights
- **Beige (Background):** Warm, calming vibe
- **White (Panels):** Clean, elevated cards

### Typography
- **Headings:** Fraunces (elegant serif)
- **Body:** IBM Plex Sans (readable)

### Layout
- Responsive grid (auto-adapts to screen size)
- Card-based design (modern, clean)
- Consistent spacing system

---

## ⌨️ Keyboard Navigation

1. Press **Tab** to move between elements
2. Press **Enter** or **Space** to activate buttons
3. Press **Escape** to close modals (if any added)
4. Press **Tab** on first load → "Skip to content" link appears

---

## 📱 Mobile View

Resize browser to <900px width:
- Navigation moves to single column
- Cards stack vertically
- Touch-friendly buttons
- Responsive grid adapts

---

## 🧪 Run Tests

```bash
npm test
```

Expected output:
```
✓ allows a user to enter login details
✓ displays doctors after loading

Test Files  2 passed (2)
```

---

## 📦 Build for Production

```bash
npm run build
```

Output: `dist/` folder ready to deploy

Preview production build:
```bash
npm run preview
```

---

## 🐛 Quick Fixes

### Server won't start?
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Port already in use?
```bash
npm run dev -- --port 3000
```

### Data not loading?
Open DevTools → Console. Look for errors.  
The mock API has artificial delays (300-400ms) to simulate real network.

---

## 📚 Learn More

| Topic | File |
|-------|------|
| Full setup | [README.md](README.md) |
| Performance tips | [PERFORMANCE.md](PERFORMANCE.md) |
| Accessibility guide | [ACCESSIBILITY.md](ACCESSIBILITY.md) |
| Deployment checklist | [CHECKLIST.md](CHECKLIST.md) |
| Complete overview | [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) |

---

## 🎯 Next Steps

1. **Explore the code:**
   - Start with [src/App.jsx](src/App.jsx) (routes)
   - Then [src/pages/Dashboard.jsx](src/pages/Dashboard.jsx) (React Query example)
   - Then [src/pages/Book.jsx](src/pages/Book.jsx) (advanced form)

2. **Customize:**
   - Change colors in [src/index.css](src/index.css)
   - Add more mock data in [src/api/mockDb.js](src/api/mockDb.js)
   - Create new pages

3. **Deploy:**
   - Push to GitHub
   - Deploy to Vercel (2 clicks!)
   - Share with your team

---

## 💡 Pro Tips

- **React Query DevTools:** Add for debugging:
  ```jsx
  import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
  <ReactQueryDevtools initialIsOpen={false} />
  ```

- **Hot Module Replacement:** Edit code and see changes without refresh!

- **ESLint:** Run `npm run lint` to check code quality

- **Type Safety:** Convert to TypeScript for even better DX

---

## 🎊 You're All Set!

Start building amazing healthcare experiences! 🏥

**Questions?** Check the docs listed above.

---

**Happy Coding! 🚀**
