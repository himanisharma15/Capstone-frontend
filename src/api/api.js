import {
  appointments,
  doctors,
  labResults,
  locations,
  records,
  specialties,
  vitals,
} from "./mockDb";
import { generateDoctorsWithGemini } from "./gemini";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Get API base URL from environment variables
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

// Cache for AI-generated doctors
let aiDoctorsCache = null;
let cacheTimestamp = null;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const matches = (value, query) =>
  value.toLowerCase().includes(query.trim().toLowerCase());

export async function fetchDoctors({ specialty, location, query }) {
  // If we have a backend URL, fetch from there
  if (API_BASE_URL) {
    try {
      const params = new URLSearchParams();
      if (specialty) params.append('specialty', specialty);
      if (location) params.append('location', location);
      if (query) params.append('query', query);
      
      const response = await fetch(`${API_BASE_URL}/api/doctors?${params.toString()}`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.warn('Backend fetch failed, falling back to local/AI:', error);
    }
  }

  await wait(300);
  
  // Try to use Gemini AI if API key is available and cache is stale
  const now = Date.now();
  const useAI = import.meta.env.VITE_GEMINI_API_KEY && 
                (!cacheTimestamp || now - cacheTimestamp > CACHE_DURATION);
  
  if (useAI && (location || specialty)) {
    try {
      const aiDoctors = await generateDoctorsWithGemini({
        location: location || '',
        specialty: specialty || '',
        count: 15
      });
      
      if (aiDoctors && aiDoctors.length > 0) {
        aiDoctorsCache = aiDoctors;
        cacheTimestamp = now;
        console.log('✨ Using Gemini AI generated doctors');
      }
    } catch (error) {
      console.warn('Falling back to mock data:', error);
    }
  }
  
  // Use AI cache if available, otherwise use mock data
  const doctorsList = aiDoctorsCache || doctors;
  
  // Filter the doctors based on criteria
  return doctorsList.filter((doctor) => {
    const specialtyMatch = specialty ? doctor.specialty === specialty : true;
    const locationMatch = location ? matches(doctor.location, location) : true;
    const queryMatch = query
      ? matches(doctor.name, query) || 
        matches(doctor.clinic, query) || 
        matches(doctor.specialty, query) ||
        matches(doctor.location, query)
      : true;
    return specialtyMatch && locationMatch && queryMatch;
  });
}

export async function fetchDoctorById(id) {
  await wait(200);
  return doctors.find((doctor) => doctor.id === id);
}

export async function fetchAppointments() {
  await wait(350);
  return appointments;
}

export async function fetchRecords() {
  await wait(300);
  return records;
}

export async function fetchVitals() {
  await wait(300);
  return vitals;
}

export async function fetchLabResults() {
  await wait(300);
  return labResults;
}

export async function fetchReferenceData() {
  await wait(200);
  return { specialties, locations };
}

export async function bookAppointment(payload) {
  await wait(400);
  const doctor = doctors.find((item) => item.id === payload.doctorId);
  const nextAppointment = {
    id: `a_${String(appointments.length + 1).padStart(3, "0")}`,
    doctorId: payload.doctorId,
    doctor: doctor?.name ?? "",
    specialty: doctor?.specialty ?? "",
    location: doctor?.location ?? "",
    date: payload.date,
    time: payload.time,
    status: "Upcoming",
    reason: payload.reason,
  };
  appointments.unshift(nextAppointment);
  return nextAppointment;
}
