import { Suspense, lazy, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchDoctors } from "../../api/api";
import { useBooking } from "../../context/BookingContext";

const Calendar = lazy(() => import("../Calendar"));

/**
 * DateTimeStep Component
 * 
 * Purpose: Second step in booking flow - select date and time
 * Features:
 * - Date picker with min/max dates
 * - Interactive calendar for time slot selection
 * - Shows selected doctor info
 * - Visual feedback for selected date/time
 * - Loading state for calendar
 */

export default function DateTimeStep() {
  const { bookingData, setField, errors } = useBooking();

  // Fetch doctors to get the selected doctor's slots
  const { data: doctors = [] } = useQuery({
    queryKey: ["doctors", "all"],
    queryFn: () => fetchDoctors({ specialty: "", location: "", query: "" }),
  });

  const selectedDoctor = useMemo(
    () => doctors.find((doc) => doc.id === bookingData.doctorId),
    [doctors, bookingData.doctorId]
  );

  // Calculate min and max dates (today to 90 days from now)
  const today = new Date().toISOString().split("T")[0];
  const maxDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 90);
    return date.toISOString().split("T")[0];
  }, []);

  const handleDateChange = (e) => {
    setField("date", e.target.value);
    // Clear time when date changes
    if (bookingData.time) {
      setField("time", "");
    }
  };

  return (
    <div className="booking-step">
      <div className="step-header">
        <h2 className="step-title">Choose Date & Time</h2>
        <p className="step-description">
          Select your preferred appointment date and time slot.
        </p>
      </div>

      {/* Doctor Info Card */}
      {selectedDoctor && (
        <div className="doctor-info-card">
          <img 
            src={selectedDoctor.image} 
            alt=""
            className="doctor-info-avatar"
          />
          <div className="doctor-info-details">
            <p className="doctor-info-name">{selectedDoctor.name}</p>
            <p className="doctor-info-meta">
              {selectedDoctor.specialty} · {selectedDoctor.location}
            </p>
            <p className="doctor-info-clinic">
              {selectedDoctor.clinic} · {selectedDoctor.experienceYears} years experience
            </p>
          </div>
        </div>
      )}

      {/* Date Selection */}
      <div className="step-section">
        <label className="field">
          <span className="field-label">
            Preferred Date
            <span className="field-required" aria-label="required">*</span>
          </span>
          <input
            type="date"
            value={bookingData.date}
            onChange={handleDateChange}
            min={today}
            max={maxDate}
            className={errors.date ? "field-error" : ""}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {errors.date && (
            <span className="field-error-message" id="date-error" role="alert">
              {errors.date}
            </span>
          )}
        </label>
      </div>

      {/* Time Slot Selection */}
      {bookingData.date && (
        <div className="step-section">
          <label className="field-label-standalone">
            Available Time Slots
            <span className="field-required" aria-label="required">*</span>
          </label>
          
          <Suspense 
            fallback={
              <div className="calendar-loading" role="status">
                <div className="spinner" aria-hidden="true"></div>
                <p>Loading available time slots...</p>
              </div>
            }
          >
            <Calendar
              slots={selectedDoctor?.slots ?? []}
              selectedTime={bookingData.time}
              onSelect={(slot) => setField("time", slot)}
            />
          </Suspense>
          
          {errors.time && (
            <span className="field-error-message" role="alert">
              {errors.time}
            </span>
          )}
        </div>
      )}

      {/* Selected Date/Time Summary */}
      {bookingData.date && bookingData.time && (
        <div className="selection-summary">
          <svg 
            className="summary-icon" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <div>
            <p className="summary-label">Your appointment</p>
            <p className="summary-value">
              {new Date(bookingData.date).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })} at {bookingData.time}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
