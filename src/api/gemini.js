/**
 * Gemini AI Service
 * Fetches dynamic doctor data using Google's Gemini AI API
 */

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

/**
 * Generate doctors using Gemini AI
 * @param {Object} params - Query parameters
 * @param {string} params.location - Location to search for doctors
 * @param {string} params.specialty - Medical specialty
 * @param {number} params.count - Number of doctors to generate
 * @returns {Promise<Array>} Array of doctor objects
 */
export async function generateDoctorsWithGemini({ location = '', specialty = '', count = 10 }) {
  if (!GEMINI_API_KEY) {
    console.warn('Gemini API key not found. Using mock data.');
    return null;
  }

  try {
    const prompt = `Generate ${count} realistic doctor profiles as a JSON array. Each doctor should be from ${location || 'various cities worldwide'} ${specialty ? `and specialize in ${specialty}` : 'with various specialties'}.

Requirements:
- Return ONLY valid JSON array, no markdown or explanations
- Each doctor must have: id, name, specialty, location, rating (4.5-5.0), experienceYears (5-25), clinic, nextAvailable (date format: YYYY-MM-DD), slots (4 time slots like "09:00")
- Use realistic doctor names appropriate to the location
- Use realistic clinic names
- Specialties: Cardiology, Dermatology, Pediatrics, Neurology, Orthopedics, General Medicine
- Generate diverse names and clinics
- Set nextAvailable dates between Feb 9-14, 2026

Example format:
[
  {
    "id": "d_ai_001",
    "name": "Dr. John Smith",
    "specialty": "Cardiology",
    "location": "New York",
    "rating": 4.8,
    "experienceYears": 15,
    "clinic": "Manhattan Heart Center",
    "nextAvailable": "2026-02-10",
    "slots": ["09:00", "10:30", "14:00", "16:30"]
  }
]`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.9,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!generatedText) {
      throw new Error('No content generated');
    }

    // Extract JSON from response (remove markdown code blocks if present)
    const jsonMatch = generatedText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Could not parse JSON from response');
    }

    const doctors = JSON.parse(jsonMatch[0]);
    
    // Add image URLs to generated doctors
    return doctors.map((doctor, index) => ({
      ...doctor,
      image: `https://i.pravatar.cc/150?img=${40 + (index % 30)}`
    }));

  } catch (error) {
    console.error('Error generating doctors with Gemini:', error);
    return null;
  }
}

/**
 * Search doctors using Gemini AI natural language
 * @param {string} query - Natural language search query
 * @returns {Promise<Object>} Parsed search parameters
 */
export async function parseSearchQuery(query) {
  if (!GEMINI_API_KEY || !query) {
    return { specialty: '', location: '', searchTerm: query };
  }

  try {
    const prompt = `Parse this doctor search query and extract parameters: "${query}"

Return ONLY a JSON object with these fields:
- specialty: one of (Cardiology, Dermatology, Pediatrics, Neurology, Orthopedics, General Medicine) or empty string
- location: city name or empty string
- searchTerm: doctor name or clinic name if mentioned, or empty string

Example input: "heart doctor in New York"
Example output: {"specialty":"Cardiology","location":"New York","searchTerm":""}

Example input: "find Dr. Smith"
Example output: {"specialty":"","location":"","searchTerm":"Dr. Smith"}`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 256,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return { specialty: '', location: '', searchTerm: query };
    }

    return JSON.parse(jsonMatch[0]);

  } catch (error) {
    console.error('Error parsing search with Gemini:', error);
    return { specialty: '', location: '', searchTerm: query };
  }
}
