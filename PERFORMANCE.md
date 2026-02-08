# 🚀 Performance Optimization Guide

This document outlines the performance optimizations implemented in CarePath and provides additional tips for production deployments.

---

## ✅ Implemented Optimizations

### 1. **React Query Caching**

React Query automatically caches API responses and serves them instantly on repeat visits.

**Configuration:**
```jsx
{
  staleTime: 1000 * 60 * 3,  // Data stays fresh for 3 minutes
  gcTime: 1000 * 60 * 30,    // Cache persists for 30 minutes
  retry: 1,                  // Retry failed requests once
  refetchOnWindowFocus: false // Don't refetch on tab focus
}
```

**Impact:**
- Eliminates redundant API calls
- Instant navigation between pages
- Reduced server load

---

### 2. **Code Splitting with Lazy Loading**

Large components are loaded on-demand using `React.lazy()`:

- `Calendar.jsx` – Only loaded on the booking page
- `VitalsChart.jsx` – Only loaded on the dashboard when vitals are displayed

**Example:**
```jsx
const Calendar = lazy(() => import("../components/Calendar"));

<Suspense fallback={<p>Loading calendar...</p>}>
  <Calendar />
</Suspense>
```

**Impact:**
- Smaller initial bundle size
- Faster time to interactive
- Progressive loading experience

---

### 3. **useMemo for Expensive Computations**

Filter objects and computed lists are memoized to prevent unnecessary recalculations:

**Search Filters:**
```jsx
const filters = useMemo(
  () => ({ query, specialty, location }),
  [query, specialty, location]
);
```

**Appointments Grouping:**
```jsx
const [upcoming, past] = useMemo(() => {
  // Group logic here
}, [appointments, now]);
```

**Impact:**
- Reduced CPU usage on re-renders
- Smoother UI during filtering

---

### 4. **Placeholder Data for Smooth Transitions**

React Query's `placeholderData` keeps old results visible while fetching new data:

```jsx
useQuery({
  queryKey: ["doctors", filters],
  queryFn: () => fetchDoctors(filters),
  placeholderData: (prev) => prev,
});
```

**Impact:**
- No flicker when changing filters
- Better perceived performance

---

### 5. **Optimistic UI Updates**

When booking an appointment, the UI updates immediately before the API responds:

```jsx
mutation.onSuccess = (newAppointment) => {
  queryClient.setQueryData(["appointments"], (old = []) => [
    newAppointment,
    ...old,
  ]);
};
```

**Impact:**
- Instant feedback to user
- Feels faster than waiting for server

---

### 6. **CSS Animations with GPU Acceleration**

Fade-in animations use `transform` (GPU-accelerated) instead of layout properties:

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
```

**Impact:**
- Smooth 60fps animations
- No layout thrashing

---

### 7. **Image-free Design**

The entire UI uses CSS shapes, gradients, and system fonts – no images or icons to download.

**Impact:**
- Zero image requests
- Instant rendering

---

## 🔧 Additional Performance Tips

### For Production Builds

1. **Enable Compression**

   Configure your server to serve Gzip or Brotli compression:
   ```
   Content-Encoding: br
   ```

2. **Add a CDN**

   Serve static assets from a CDN like Cloudflare or Vercel Edge Network.

3. **Preload Critical Assets**

   Add to `index.html`:
   ```html
   <link rel="preload" href="/assets/index.js" as="script">
   ```

4. **Use HTTP/2 or HTTP/3**

   Modern protocols allow multiplexed requests for faster loading.

---

### React-Specific

5. **Avoid Inline Functions in JSX**

   Extract handlers to avoid recreating functions on every render:
   ```jsx
   // ❌ Bad
   <button onClick={() => handleClick(id)}>Click</button>

   // ✅ Good
   const onClick = useCallback(() => handleClick(id), [id]);
   <button onClick={onClick}>Click</button>
   ```

6. **Use React DevTools Profiler**

   Identify slow renders and unnecessary re-renders in development.

7. **Consider React Compiler (Experimental)**

   React 19's new compiler can auto-optimize components (not included in this template).

---

### API & Data

8. **Implement Pagination**

   For large datasets (e.g., 1000+ doctors), paginate results:
   ```jsx
   fetchDoctors({ page: 1, limit: 20 })
   ```

9. **Add Background Refetching**

   Keep data fresh without blocking the UI:
   ```jsx
   useQuery({
     queryKey: ["appointments"],
     queryFn: fetchAppointments,
     refetchInterval: 1000 * 60 * 5, // Refetch every 5 min
   });
   ```

10. **Prefetch Critical Data**

    Load data before navigation:
    ```jsx
    queryClient.prefetchQuery({
      queryKey: ["doctors"],
      queryFn: fetchDoctors,
    });
    ```

---

### Accessibility & Performance Synergy

11. **Reduce Motion for Users**

    Respect `prefers-reduced-motion`:
    ```css
    @media (prefers-reduced-motion: reduce) {
      * {
        animation-duration: 0.01ms !important;
      }
    }
    ```

12. **Use Semantic HTML**

    Browsers parse semantic tags faster than div soup.

---

## 📊 Performance Checklist

Before deploying, ensure:

- [ ] All images are optimized (WebP, lazy-loaded)
- [ ] JS bundle size is under 200KB (gzipped)
- [ ] Lighthouse Performance score is 90+
- [ ] First Contentful Paint (FCP) is under 1.5s
- [ ] Time to Interactive (TTI) is under 3s
- [ ] No unnecessary re-renders (check React DevTools)
- [ ] API responses are under 500ms (or cached)

---

## 🧪 Measuring Performance

### Tools

- **Lighthouse** (Chrome DevTools → Lighthouse tab)
- **WebPageTest** (https://www.webpagetest.org/)
- **React DevTools Profiler** (Browser extension)
- **Vite Bundle Analyzer**:
  ```bash
  npm run build -- --mode analyze
  ```

### Key Metrics

| Metric | Target |
|--------|--------|
| FCP (First Contentful Paint) | < 1.5s |
| LCP (Largest Contentful Paint) | < 2.5s |
| TTI (Time to Interactive) | < 3.5s |
| CLS (Cumulative Layout Shift) | < 0.1 |

---

## 🌐 Offline Support (Future Enhancement)

To enable offline mode with React Query:

```jsx
import { persistQueryClient } from "@tanstack/react-query-persist-client";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";

const persister = createSyncStoragePersister({
  storage: window.localStorage,
});

persistQueryClient({
  queryClient,
  persister,
});
```

**Impact:**
- App works without internet
- Cached data persists across sessions

---

## 📚 Further Reading

- [React Query Performance Guide](https://tanstack.com/query/latest/docs/framework/react/guides/performance)
- [React 19 Docs](https://react.dev/)
- [Web.dev Performance Guide](https://web.dev/performance/)

---

**Keep the app fast. Users expect instant experiences!** ⚡
