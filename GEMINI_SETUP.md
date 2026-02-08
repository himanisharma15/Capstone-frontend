# Gemini AI Integration Guide

## 🚀 Setup Instructions

### 1. Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy your API key

### 2. Configure the API Key

1. Open the `.env` file in the root directory
2. Replace `your_gemini_api_key_here` with your actual API key:

```env
VITE_GEMINI_API_KEY=AIzaSyC-your-actual-api-key-here
```

3. Save the file

### 3. Restart the Development Server

```bash
npm run dev
```

## 🎯 Features

### AI-Generated Doctors
When you search with a **location** or **specialty**, the app will:
- Use Gemini AI to generate realistic doctor profiles
- Create doctors specific to your search criteria
- Cache results for 5 minutes to save API calls
- Automatically fall back to mock data if API fails

### Examples:
- Search location: "**Paris**" → Gemini generates French doctors in Paris
- Select specialty: "**Cardiology**" + location "**Berlin**" → Generates cardiologists in Berlin
- Type any city worldwide → Get AI-generated doctors for that location

### Smart Search
- Gemini understands natural language queries
- Searches across name, specialty, location, and clinic
- Case-insensitive partial matching

## 🔧 How It Works

### 1. **Automatic AI Generation**
```javascript
// When you filter by location or specialty:
const doctors = await generateDoctorsWithGemini({
  location: 'Tokyo',
  specialty: 'Cardiology',
  count: 15
});
// → Returns 15 realistic cardiologists in Tokyo
```

### 2. **Smart Caching**
- Results cached for 5 minutes
- Reduces API calls
- Instant results for repeated searches

### 3. **Fallback System**
```
1. Try Gemini AI (if API key exists and filters active)
   ↓
2. Use cached AI results (if available and fresh)
   ↓
3. Fall back to mock data (27 pre-defined doctors)
```

## 📊 API Usage

### Without API Key:
- Shows 27 pre-defined doctors from worldwide cities
- Standard filtering works
- No AI features

### With API Key:
- ✨ Generates new doctors for any location
- ✨ Creates doctors matching your specialty
- ✨ Realistic names based on location
- ✨ AI-powered doctor profiles
- ✨ Unlimited locations worldwide

## 🌍 Test Scenarios

### Test 1: AI Generation
1. Add your Gemini API key to `.env`
2. Search location: "**Tokyo**"
3. Select specialty: "**Neurology**"
4. See AI-generated Japanese neurologists in Tokyo!

### Test 2: Cache Performance
1. Search: "**London**"
2. Wait for results (API call)
3. Search: "**London**" again
4. Instant results (from cache)

### Test 3: Fallback
1. Don't add API key (leave `.env` empty)
2. Search works with 27 mock doctors
3. No errors, smooth experience

## 🔒 Security

- ✅ `.env` file is in `.gitignore`
- ✅ API key never committed to Git
- ✅ Use `.env.example` as template
- ✅ API key only stored locally

## ⚡ Performance Tips

1. **Cache Duration**: Results cached for 5 minutes
   - Modify in `/src/api/api.js`: `CACHE_DURATION`

2. **Doctor Count**: Default 15 doctors per generation
   - Adjust in `/src/api/api.js`: `count: 15`

3. **Reduce API Calls**:
   - Use specialty + location filters together
   - Let cache expire before re-generating
   - Use mock data for development

## 🐛 Troubleshooting

### "Using mock data" console message
**Cause**: No API key configured or API error  
**Solution**: Add valid API key to `.env` file

### Doctors not generating
**Cause**: Invalid API key or network issue  
**Solution**: 
1. Verify API key is correct
2. Check console for errors
3. Ensure internet connection

### Old results showing
**Cause**: Cache not expired  
**Solution**: 
- Wait 5 minutes for cache to expire
- Or restart dev server to clear cache

## 💡 Tips

1. **Free Tier**: Gemini API has generous free tier
2. **Rate Limits**: Cache prevents hitting rate limits
3. **Realistic Data**: AI generates location-appropriate names
4. **Testing**: Use mock data during development to save API calls

## 📝 Code Structure

```
src/api/
├── gemini.js          # Gemini AI integration
│   ├── generateDoctorsWithGemini()  # Generate doctors
│   └── parseSearchQuery()           # Natural language parsing
├── api.js             # Main API with AI integration
│   ├── fetchDoctors() # Fetches with AI fallback
│   └── Cache system   # 5-minute caching
└── mockDb.js          # Fallback mock data (27 doctors)
```

## 🎉 What You Get

### Without Gemini:
- 27 worldwide doctors
- 10+ countries
- 25 cities
- 6 specialties

### With Gemini:
- **Unlimited doctors**
- **ANY city worldwide**
- **Dynamic generation**
- **Location-specific names**
- **Realistic profiles**
- **AI-powered search**

---

## Quick Start

```bash
# 1. Add API key to .env
echo "VITE_GEMINI_API_KEY=your_key_here" > .env

# 2. Restart server
npm run dev

# 3. Search with location or specialty
# Watch console for: "✨ Using Gemini AI generated doctors"
```

🎯 **Ready to go!** Try searching for doctors in any city worldwide!
