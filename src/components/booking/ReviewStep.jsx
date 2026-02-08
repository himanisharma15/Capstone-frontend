import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchDoctors } from "../../api/api";
import { useBooking } from "../../context/BookingContext";

/**
 * ReviewStep Component
 * 
 * Purpose: Fourth step in booking flow - review and confirm
 * Features:
 * - Comprehensive summary of all booking details
 * - Edit buttons to go back to specific steps
 * - Visual organization with cards
 * - Confirmation action
 */

export default function ReviewStep({ onEdit }) {
  const { bookingData } = useBooking();

  // Fetch doctors to get the selected doctor's details
  const { data: doctors = [] } = useQuery({
    queryKey: ["doctors", "all"],
    queryFn: () => fetchDoctors({ specialty: "", location: "", query: "" }),
  });

  const selectedDoctor = useMemo(
    () => doctors.find((doc) => doc.id === bookingData.doctorId),
    [doctors, bookingData.doctorId]
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="booking-step">
      <div className="step-header">
        <h2 className="step-title">Review Your Appointment</h2>
        <p className="step-description">
          Please review all details before confirming your appointment.
        </p>
      </div>

      <div className="review-container">
        {/* Doctor Information */}
        <div className="review-card">
          <div className="review-card-header">
            <h3 className="review-card-title">Healthcare Provider</h3>
            <button
              type="button"
              className="review-edit-btn"
              onClick={() => onEdit(0)}
              aria-label="Edit doctor selection"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit
            </button>
          </div>
          {selectedDoctor && (
            <div className="review-card-content">
              <div className="review-doctor">
                <img 
                  src={selectedDoctor.image} 
                  alt=""
                  className="review-doctor-avatar"
                />
                <div className="review-doctor-details">
                  <p className="review-doctor-name">{selectedDoctor.name}</p>
                  <p className="review-doctor-specialty">{selectedDoctor.specialty}</p>
                  <p className="review-doctor-meta">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {selectedDoctor.location}
                  </p>
                  <p className="review-doctor-meta">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                    {selectedDoctor.clinic}
                  </p>
                  <p className="review-doctor-rating">
                    <span className="rating-badge">★ {selectedDoctor.rating}</span>
                    {selectedDoctor.experienceYears} years experience
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Date & Time Information */}
        <div className="review-card">
          <div className="review-card-header">
            <h3 className="review-card-title">Appointment Date & Time</h3>
            <button
              type="button"
              className="review-edit-btn"
              onClick={() => onEdit(1)}
              aria-label="Edit date and time"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit
            </button>
          </div>
          <div className="review-card-content">
            <div className="review-datetime">
              <div className="review-datetime-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <div>
                <p className="review-datetime-date">{formatDate(bookingData.date)}</p>
                <p className="review-datetime-time">{bookingData.time}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Patient Information */}
        <div className="review-card">
          <div className="review-card-header">
            <h3 className="review-card-title">Patient Details</h3>
            <button
              type="button"
              className="review-edit-btn"
              onClick={() => onEdit(2)}
              aria-label="Edit patient information"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit
            </button>
          </div>
          <div className="review-card-content">
            <div className="review-detail-row">
              <span className="review-label">Patient Name</span>
              <span className="review-value">{bookingData.patientName}</span>
            </div>
            <div className="review-detail-row">
              <span className="review-label">Phone Number</span>
              <span className="review-value">{bookingData.patientPhone}</span>
            </div>
            <div className="review-detail-row">
              <span className="review-label">Email Address</span>
              <span className="review-value">{bookingData.patientEmail}</span>
            </div>
            <div className="review-detail-row">
              <span className="review-label">Contact Preference</span>
              <span className="review-value">{bookingData.contactPreference}</span>
            </div>
          </div>
        </div>

        {/* Visit Reason */}
        <div className="review-card">
          <div className="review-card-header">
            <h3 className="review-card-title">Visit Information</h3>
            <button
              type="button"
              className="review-edit-btn"
              onClick={() => onEdit(2)}
              aria-label="Edit visit information"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit
            </button>
          </div>
          <div className="review-card-content">
            <div className="review-detail-column">
              <span className="review-label">Reason for Visit</span>
              <p className="review-text">{bookingData.reason}</p>
            </div>
            {bookingData.notes && (
              <div className="review-detail-column">
                <span className="review-label">Additional Notes</span>
                <p className="review-text">{bookingData.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Notice */}
      <div className="confirmation-notice">
        <svg 
          className="confirmation-icon" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
        <div>
          <p className="confirmation-title">Before you confirm</p>
          <p className="confirmation-text">
            A confirmation will be sent to {bookingData.patientEmail} via {bookingData.contactPreference.toLowerCase()}. 
            You'll receive appointment details and any pre-visit instructions.
          </p>
        </div>
      </div>
    </div>
  );
}
