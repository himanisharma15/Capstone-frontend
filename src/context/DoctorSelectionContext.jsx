import { createContext, useContext, useState, useMemo, useCallback } from "react";

/**
 * DoctorSelectionContext
 * 
 * Purpose: Manage selected doctor state across the booking flow
 * Used in: Search → Book → Confirmation pages
 * 
 * State:
 * - selectedDoctor: Currently selected doctor object or null
 * 
 * Actions:
 * - selectDoctor: Set the selected doctor
 * - clearSelection: Clear the selected doctor
 */

const DoctorSelectionContext = createContext();

export function DoctorSelectionProvider({ children }) {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  // Select a doctor and store in state
  const selectDoctor = useCallback((doctor) => {
    setSelectedDoctor(doctor);
    // Also store in sessionStorage for persistence across page refreshes
    if (doctor) {
      sessionStorage.setItem('selected_doctor', JSON.stringify(doctor));
    }
  }, []);

  // Clear selected doctor
  const clearSelection = useCallback(() => {
    setSelectedDoctor(null);
    sessionStorage.removeItem('selected_doctor');
  }, []);

  // Restore from sessionStorage on mount
  const value = useMemo(() => {
    // Try to restore from sessionStorage if no doctor selected
    if (!selectedDoctor) {
      const stored = sessionStorage.getItem('selected_doctor');
      if (stored) {
        try {
          const doctor = JSON.parse(stored);
          return { selectedDoctor: doctor, selectDoctor, clearSelection };
        } catch (e) {
          console.error('Failed to parse stored doctor:', e);
        }
      }
    }
    
    return {
      selectedDoctor,
      selectDoctor,
      clearSelection
    };
  }, [selectedDoctor, selectDoctor, clearSelection]);

  return (
    <DoctorSelectionContext.Provider value={value}>
      {children}
    </DoctorSelectionContext.Provider>
  );
}

/**
 * Hook to access doctor selection context
 * 
 * @returns {Object} { selectedDoctor, selectDoctor, clearSelection }
 * @throws {Error} If used outside DoctorSelectionProvider
 */
export function useDoctorSelection() {
  const context = useContext(DoctorSelectionContext);
  
  if (!context) {
    throw new Error(
      'useDoctorSelection must be used within DoctorSelectionProvider'
    );
  }
  
  return context;
}
