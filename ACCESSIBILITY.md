# ♿ Accessibility Guide

This document explains the accessibility features implemented in CarePath and provides guidelines for maintaining and improving accessibility.

---

## 🎯 WCAG Compliance

CarePath aims for **WCAG 2.1 Level AA** compliance, ensuring the app is usable by people with disabilities.

---

## ✅ Implemented Features

### 1. **Keyboard Navigation**

All interactive elements are keyboard-accessible:

- Tab through links, buttons, and form fields
- Enter/Space to activate buttons
- Arrow keys for radio/checkbox groups (future enhancement)

**Test:**
```
1. Press Tab repeatedly
2. Verify focus order is logical (top-to-bottom, left-to-right)
3. Ensure focus indicator is visible
```

---

### 2. **Skip-to-Content Link**

A hidden link appears on Tab focus, allowing users to skip navigation:

```jsx
<a className="skip-link" href="#main-content">
  Skip to content
</a>
```

**CSS:**
```css
.skip-link {
  position: absolute;
  left: -999px;
}
.skip-link:focus {
  left: 20px;
  top: 20px;
}
```

**Why:**
- Screen reader users can bypass repetitive nav
- Keyboard users save time

---

### 3. **ARIA Labels & Roles**

Semantic HTML + ARIA attributes enhance screen reader experience:

**Examples:**

- **Status updates:**
  ```jsx
  <p role="status">Loading appointments...</p>
  <p role="alert">Unable to load data.</p>
  ```

- **Live regions:**
  ```jsx
  <span className="pill" aria-live="polite">
    {doctors.length} matches
  </span>
  ```

- **Current page:**
  ```jsx
  <nav aria-label="Primary">
    <NavLink aria-current="page">Dashboard</NavLink>
  </nav>
  ```

- **Form validation:**
  ```jsx
  <input
    aria-invalid={hasError}
    aria-describedby="error-message"
  />
  <p id="error-message">{error}</p>
  ```

**Why:**
- Screen readers announce state changes
- Users know which page they're on
- Errors are clearly communicated

---

### 4. **Focus Management**

Focus is programmatically moved on step changes in the booking form:

```jsx
const focusRef = useRef(null);
useEffect(() => {
  focusRef.current?.focus();
}, [step]);

<input ref={focusRef} />
```

**Why:**
- Users don't have to manually navigate after step change
- Reduces cognitive load

---

### 5. **Semantic HTML**

Proper HTML5 elements structure the document:

- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`
- `<h1>`-`<h3>` heading hierarchy
- `<label>` for every `<input>`
- `<button>` instead of clickable divs

**Why:**
- Screen readers announce landmarks
- Improves SEO and browser features (reader mode)

---

### 6. **Color Contrast**

All text meets WCAG AA contrast ratios:

| Text              | Background | Ratio  |
|-------------------|------------|--------|
| var(--text)       | #f5f1ea    | 12.5:1 |
| var(--muted)      | #ffffff    | 5.2:1  |
| white             | var(--primary) | 7.8:1 |

**Test:**
- Use [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- Or Chrome DevTools → CSS Overview → Contrast issues

---

### 7. **Form Accessibility**

Every form field has:

1. A visible `<label>`
2. Associated with `<input>` via nesting or `for`/`id`
3. Error messages linked with `aria-describedby`
4. Required fields marked with `required` attribute

**Example:**
```jsx
<label className="field">
  <span>Patient name</span>
  <input
    type="text"
    required
    aria-invalid={hasError}
    aria-describedby={hasError ? "name-error" : undefined}
  />
</label>
{hasError && <p id="name-error" className="error">{error}</p>}
```

---

### 8. **Reduced Motion**

Respects user preference for reduced animations:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
  }
}
```

**Why:**
- Prevents motion sickness
- Required for WCAG 2.1 compliance

---

### 9. **Alt Text (Future)**

When images are added, ensure:
```jsx
<img src="doctor.jpg" alt="Dr. Asha Nair, Cardiologist" />
```

For decorative images:
```jsx
<img src="pattern.svg" alt="" role="presentation" />
```

---

## 🔧 Testing Checklist

### Automated Tests

- [ ] Run Lighthouse Accessibility audit (Chrome DevTools)
- [ ] Use axe DevTools browser extension
- [ ] Check with WAVE (browser extension)

### Manual Tests

- [ ] Navigate entire app using only keyboard
- [ ] Test with screen reader (NVDA, JAWS, or VoiceOver)
- [ ] Zoom to 200% and verify layout doesn't break
- [ ] Check color contrast with DevTools

---

## 🧑‍🦯 Screen Reader Testing

### macOS (VoiceOver)

1. Cmd + F5 to enable VoiceOver
2. Use VO + Right Arrow to navigate
3. Listen for landmarks, headings, and form labels

### Windows (NVDA - Free)

1. Download from [nvaccess.org](https://www.nvaccess.org/)
2. Press Insert + Down Arrow to read page
3. Use H key to jump between headings

---

## 🚨 Common Pitfalls to Avoid

1. **Don't use divs as buttons**
   ```jsx
   ❌ <div onClick={...}>Click</div>
   ✅ <button onClick={...}>Click</button>
   ```

2. **Don't remove focus outlines**
   ```css
   ❌ button:focus { outline: none; }
   ✅ button:focus { outline: 2px solid var(--primary); }
   ```

3. **Don't hide errors from screen readers**
   ```jsx
   ❌ <span className="hidden">{error}</span>
   ✅ <p role="alert">{error}</p>
   ```

4. **Don't forget form labels**
   ```jsx
   ❌ <input placeholder="Name" />
   ✅ <label>Name<input /></label>
   ```

5. **Don't use color alone to convey meaning**
   ```jsx
   ❌ <span style={{ color: "red" }}>Error</span>
   ✅ <span role="alert">❌ Error</span>
   ```

---

## 📚 Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Articles](https://webaim.org/articles/)
- [A11y Project Checklist](https://www.a11yproject.com/checklist/)
- [MDN Accessibility Guide](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

---

## 🎓 Key Takeaways

- **Accessibility is not optional** – it's a legal requirement in many regions
- **Keyboard and screen reader support are the foundation**
- **Test with real assistive technologies, not just automated tools**
- **Semantic HTML + ARIA = Better UX for everyone**

---

**Everyone deserves access to quality healthcare information.** ♿
