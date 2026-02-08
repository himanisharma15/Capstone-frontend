import { createContext, useContext, useReducer, useEffect } from "react";

/**
 * BookingContext
 * 
 * Purpose: Manage multi-step booking flow state
 * Features:
 * - Persistent booking data across steps
 * - Step validation
 * - Navigation between steps
 * - Local storage persistence
 * - Error state management
 */

const BookingContext = createContext(null);

// Initial booking state
const initialState = {
  currentStep: 0,
  bookingData: {
    doctorId: "",
    date: "",
    time: "",
    reason: "",
    patientName: "",
    patientPhone: "",
    patientEmail: "",
    notes: "",
    contactPreference: "Email",
  },
  errors: {},
  isCompleted: false,
};

// Validation rules for each step
function validateStep(step, data) {
  const errors = {};
  
  switch (step) {
    case 0: // Doctor selection
      if (!data.doctorId) {
        errors.doctorId = "Please select a doctor to continue";
      }
      break;
      
    case 1: // Date & Time
      if (!data.date) {
        errors.date = "Please choose an appointment date";
      }
      if (!data.time) {
        errors.time = "Please select a time slot";
      }
      break;
      
    case 2: // Patient Info
      if (!data.patientName || data.patientName.trim().length < 2) {
        errors.patientName = "Please enter patient's full name";
      }
      if (!data.patientPhone || !/^\+?[\d\s-()]{10,}$/.test(data.patientPhone)) {
        errors.patientPhone = "Please enter a valid phone number";
      }
      if (!data.patientEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.patientEmail)) {
        errors.patientEmail = "Please enter a valid email address";
      }
      if (!data.reason || data.reason.trim().length < 10) {
        errors.reason = "Please provide a brief reason for your visit (at least 10 characters)";
      }
      break;
      
    case 3: // Review (no validation needed)
      break;
      
    default:
      break;
  }
  
  return errors;
}

// Reducer for state management
function bookingReducer(state, action) {
  switch (action.type) {
    case "SET_FIELD":
      return {
        ...state,
        bookingData: {
          ...state.bookingData,
          [action.field]: action.value,
        },
        errors: {
          ...state.errors,
          [action.field]: "", // Clear error for this field
        },
      };
      
    case "SET_MULTIPLE_FIELDS":
      return {
        ...state,
        bookingData: {
          ...state.bookingData,
          ...action.fields,
        },
      };
      
    case "NEXT_STEP": {
      const errors = validateStep(state.currentStep, state.bookingData);
      if (Object.keys(errors).length > 0) {
        return { ...state, errors };
      }
      return {
        ...state,
        currentStep: state.currentStep + 1,
        errors: {},
      };
    }
    
    case "PREV_STEP":
      return {
        ...state,
        currentStep: Math.max(0, state.currentStep - 1),
        errors: {},
      };
      
    case "GO_TO_STEP":
      return {
        ...state,
        currentStep: action.step,
        errors: {},
      };
      
    case "SET_ERRORS":
      return {
        ...state,
        errors: action.errors,
      };
      
    case "COMPLETE_BOOKING":
      return {
        ...state,
        isCompleted: true,
      };
      
    case "RESET":
      return initialState;
      
    case "LOAD_FROM_STORAGE":
      return {
        ...state,
        ...action.data,
      };
      
    default:
      return state;
  }
}

// Provider component
export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);
  
  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("healthcareBookingData");
      if (saved) {
        const parsed = JSON.parse(saved);
        // Only restore if not completed and data is recent (within 24 hours)
        const savedTime = parsed.timestamp || 0;
        const isRecent = Date.now() - savedTime < 24 * 60 * 60 * 1000;
        
        if (!parsed.isCompleted && isRecent) {
          dispatch({ type: "LOAD_FROM_STORAGE", data: parsed });
        }
      }
    } catch (err) {
      console.error("Failed to load booking data from storage:", err);
    }
  }, []);
  
  // Save to localStorage whenever state changes
  useEffect(() => {
    if (!state.isCompleted) {
      try {
        const dataToSave = {
          ...state,
          timestamp: Date.now(),
        };
        localStorage.setItem("healthcareBookingData", JSON.stringify(dataToSave));
      } catch (err) {
        console.error("Failed to save booking data to storage:", err);
      }
    } else {
      // Clear storage after successful booking
      localStorage.removeItem("healthcareBookingData");
    }
  }, [state]);
  
  const value = {
    ...state,
    dispatch,
    // Helper methods
    setField: (field, value) => dispatch({ type: "SET_FIELD", field, value }),
    setMultipleFields: (fields) => dispatch({ type: "SET_MULTIPLE_FIELDS", fields }),
    nextStep: () => dispatch({ type: "NEXT_STEP" }),
    prevStep: () => dispatch({ type: "PREV_STEP" }),
    goToStep: (step) => dispatch({ type: "GO_TO_STEP", step }),
    validateCurrentStep: () => {
      const errors = validateStep(state.currentStep, state.bookingData);
      if (Object.keys(errors).length > 0) {
        dispatch({ type: "SET_ERRORS", errors });
        return false;
      }
      return true;
    },
    completeBooking: () => dispatch({ type: "COMPLETE_BOOKING" }),
    resetBooking: () => dispatch({ type: "RESET" }),
  };
  
  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}

// Custom hook to use booking context
export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return context;
}
