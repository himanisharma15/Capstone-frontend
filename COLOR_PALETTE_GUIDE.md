# Healthcare Color Palette Reference

## 🎨 Current Color Scheme: **Emerald Wellness**

### Primary Colors
```css
/* Main Brand Colors */
--primary: #10b981;           /* Emerald Green */
--primary-hover: #059669;     /* Forest Green */
--primary-light: #d1fae5;     /* Mint Tint */
--primary-soft: #ecfdf5;      /* Pearl Mint */

/* Accent Colors */
--accent: #0891b2;            /* Medical Cyan */
--accent-warm: #f59e0b;       /* Amber Alert */
```

### Hex Values
- Primary: `#10b981` - RGB(16, 185, 129)
- Primary Hover: `#059669` - RGB(5, 150, 105)
- Accent: `#0891b2` - RGB(8, 145, 178)

### When to Use
- **Primary**: Buttons, active states, links, success messages
- **Primary Light**: Backgrounds, hover states, selected items
- **Primary Soft**: Subtle tints, badges, pills
- **Accent**: Secondary buttons, highlights, info states
- **Accent Warm**: Warnings, ratings, important badges

---

## 🏥 Alternative Healthcare Color Palettes

### Option 1: **Ocean Blue Medical**
*Professional, trustworthy, calming*

```css
:root {
  --primary: #0ea5e9;        /* Sky Blue */
  --primary-hover: #0284c7;  /* Ocean Blue */
  --primary-light: #e0f2fe;  /* Pale Sky */
  --primary-soft: #f0f9ff;   /* Ice Blue */
  --accent: #06b6d4;         /* Cyan */
  --accent-warm: #f97316;    /* Orange */
}
```

**Best for:** Hospitals, general practitioners, dental clinics

---

### Option 2: **Teal Healthcare**
*Modern, clean, medical precision*

```css
:root {
  --primary: #14b8a6;        /* Teal */
  --primary-hover: #0d9488;  /* Deep Teal */
  --primary-light: #ccfbf1;  /* Mint Teal */
  --primary-soft: #f0fdfa;   /* Ice Teal */
  --accent: #06b6d4;         /* Bright Cyan */
  --accent-warm: #f59e0b;    /* Amber */
}
```

**Best for:** Specialty clinics, telehealth platforms, wellness centers

---

### Option 3: **Mint Medical**
*Fresh, approachable, wellness-focused*

```css
:root {
  --primary: #22c55e;        /* Lime Green */
  --primary-hover: #16a34a;  /* Forest Green */
  --primary-light: #dcfce7;  /* Light Mint */
  --primary-soft: #f0fdf4;   /* Pale Mint */
  --accent: #3b82f6;         /* Blue */
  --accent-warm: #eab308;    /* Yellow */
}
```

**Best for:** Wellness apps, fitness-medical hybrid, nutrition services

---

### Option 4: **Violet Care**
*Modern, innovative, mental health friendly*

```css
:root {
  --primary: #8b5cf6;        /* Purple */
  --primary-hover: #7c3aed;  /* Deep Purple */
  --primary-light: #ede9fe;  /* Lavender */
  --primary-soft: #f5f3ff;   /* Pale Lavender */
  --accent: #06b6d4;         /* Cyan */
  --accent-warm: #f59e0b;    /* Amber */
}
```

**Best for:** Mental health services, therapy apps, holistic wellness

---

### Option 5: **Professional Navy**
*Traditional, authoritative, established*

```css
:root {
  --primary: #3b82f6;        /* Blue */
  --primary-hover: #2563eb;  /* Royal Blue */
  --primary-light: #dbeafe;  /* Powder Blue */
  --primary-soft: #eff6ff;   /* Ice Blue */
  --accent: #0891b2;         /* Teal */
  --accent-warm: #f97316;    /* Orange */
}
```

**Best for:** Insurance companies, large hospital networks, corporate health

---

## 🎯 How to Change the Color Scheme

### Step 1: Choose Your Palette
Pick one of the alternatives above or create your own

### Step 2: Update CSS Variables
Open `src/index.css` and replace the `:root` section:

```css
:root {
  /* Replace these values with your chosen palette */
  --primary: #YOUR_COLOR;
  --primary-hover: #YOUR_DARKER_COLOR;
  --primary-light: #YOUR_LIGHT_TINT;
  --primary-soft: #YOUR_SOFT_TINT;
  --accent: #YOUR_ACCENT;
  --accent-warm: #YOUR_WARM_ACCENT;
}
```

### Step 3: Test Accessibility
Use tools to verify contrast ratios:
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Coolors Contrast Checker](https://coolors.co/contrast-checker)

**Requirements:**
- Body text on white background: 4.5:1 minimum
- Large text (18px+): 3:1 minimum
- White text on primary color: 4.5:1 minimum

---

## 🔧 Color Generation Tools

### Recommended Tools
1. **[Coolors.co](https://coolors.co)** - Generate color palettes
2. **[Adobe Color](https://color.adobe.com)** - Professional color wheels
3. **[Color Hunt](https://colorhunt.co)** - Curated palettes
4. **[Tailwind Color Generator](https://uicolors.app/create)** - Generate full scales

### Creating a Consistent Scale
If you have a primary color, use these tools to generate tints/shades:
- **Tint**: Mix with white (lighter versions)
- **Shade**: Mix with black (darker versions)
- **Tone**: Mix with gray (muted versions)

---

## 🎨 Color Psychology in Healthcare

### Green 💚
- **Meaning**: Health, growth, renewal, harmony
- **Use**: General healthcare, wellness, natural health
- **Emotions**: Calm, balanced, trustworthy

### Blue 💙
- **Meaning**: Trust, professionalism, stability, cleanliness
- **Use**: Hospitals, insurance, corporate health
- **Emotions**: Safe, reliable, confident

### Teal/Cyan 🩵
- **Meaning**: Medical precision, innovation, freshness
- **Use**: Tech health platforms, modern clinics
- **Emotions**: Modern, clean, precise

### Purple 💜
- **Meaning**: Compassion, spirituality, creativity
- **Use**: Mental health, holistic care, therapy
- **Emotions**: Caring, understanding, supportive

### Orange/Amber 🧡
- **Use**: Warnings, highlights, energy
- **Avoid**: Primary brand color (too energetic)
- **Emotions**: Urgent, important, attention-grabbing

---

## 📊 Usage Guidelines

### Primary Color Distribution
- Primary actions: 60%
- Accent colors: 30%
- Warm accent: 10%

### Where to Use Primary
✅ Primary buttons  
✅ Active navigation  
✅ Links  
✅ Success states  
✅ Progress indicators  
✅ Selected items  

### Where to Use Accent
✅ Secondary buttons  
✅ Info badges  
✅ Hover states  
✅ Icons  
✅ Highlights  

### Where to Use Warm Accent
✅ Ratings  
✅ Warnings  
✅ Important badges  
✅ Call-to-action highlights  

---

## 🌈 Gradient Combinations

### Current Gradient
```css
background: linear-gradient(135deg, #10b981 0%, #0891b2 100%);
/* Emerald to Cyan */
```

### Alternative Gradients

**Ocean Wave**
```css
linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%);
```

**Forest Calm**
```css
linear-gradient(135deg, #22c55e 0%, #14b8a6 100%);
```

**Royal Professional**
```css
linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
```

**Sunset Care**
```css
linear-gradient(135deg, #f97316 0%, #f59e0b 100%);
```

---

## 🧪 Testing Your Colors

### Checklist
- [ ] Primary color is calming/trustworthy
- [ ] Contrast ratios meet WCAG AA
- [ ] Colors work in both light mode
- [ ] Gradients are not overwhelming
- [ ] Colors are distinguishable for colorblind users
- [ ] Print-friendly (if needed)

### Colorblind Testing
Use tools like:
- [Coblis Color Blindness Simulator](https://www.color-blindness.com/coblis-color-blindness-simulator/)
- [Stark](https://www.getstark.co/) (browser extension)

---

## 💡 Pro Tips

1. **Stay Consistent**: Once you pick a palette, stick with it
2. **Test on Mobile**: Colors can look different on various screens
3. **Consider Your Brand**: Match existing brand colors if applicable
4. **Cultural Context**: Some colors have different meanings globally
5. **Start Simple**: Master one palette before exploring alternatives

---

## 📝 Quick Copy-Paste Palettes

### Emerald Wellness (Current)
```css
--primary: #10b981; --primary-hover: #059669; --primary-light: #d1fae5; --primary-soft: #ecfdf5; --accent: #0891b2; --accent-warm: #f59e0b;
```

### Ocean Blue Medical
```css
--primary: #0ea5e9; --primary-hover: #0284c7; --primary-light: #e0f2fe; --primary-soft: #f0f9ff; --accent: #06b6d4; --accent-warm: #f97316;
```

### Teal Healthcare
```css
--primary: #14b8a6; --primary-hover: #0d9488; --primary-light: #ccfbf1; --primary-soft: #f0fdfa; --accent: #06b6d4; --accent-warm: #f59e0b;
```

### Mint Medical
```css
--primary: #22c55e; --primary-hover: #16a34a; --primary-light: #dcfce7; --primary-soft: #f0fdf4; --accent: #3b82f6; --accent-warm: #eab308;
```

### Violet Care
```css
--primary: #8b5cf6; --primary-hover: #7c3aed; --primary-light: #ede9fe; --primary-soft: #f5f3ff; --accent: #06b6d4; --accent-warm: #f59e0b;
```

---

*Choose wisely - colors communicate before words do!* 🎨
