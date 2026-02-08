import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { bookAppointment } from "../api/api";
import { useBooking } from "../context/BookingContext";
import { useToast } from "../context/ToastContext";
import Stepper from "../components/Stepper";
import DoctorSelectionStep from "../components/booking/DoctorSelectionStep";
import DateTimeStep from "../components/booking/DateTimeStep";
import PatientInfoStep from "../components/booking/PatientInfoStep";
import ReviewStep from "../components/booking/ReviewStep";

/**
 * Book Appointment Page
 * 
 * Purpose: Multi-step booking flow for scheduling healthcare appointments
 * Features:
 * - 4-step process: Doctor → Date & Time → Patient Info → Review
 * - Progress saving with localStorage
 * - Step validation before proceeding
 * - Accessible stepper navigation
 * - Success confirmation
 */

export default function Book() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { addToast } = useToast();
  const {
    currentStep,
    bookingData,
    setField,
    nextStep,
    prevStep,
    goToStep,
    validateCurrentStep,
    completeBooking,
    resetBooking,
    isCompleted,
  } = useBooking();

  // Pre-fill doctor if coming from search page
  useEffect(() => {
    const doctorId = searchParams.get("doctorId");
    if (doctorId && !bookingData.doctorId) {
      setField("doctorId", doctorId);
    }
  }, [searchParams, bookingData.doctorId, setField]);

  // Mutation for booking appointment
  const mutation = useMutation({
    mutationFn: bookAppointment,
    onSuccess: (newAppointment) => {
      queryClient.setQueryData(["appointments"], (old = []) => [
        newAppointment,
        ...old,
      ]);
      completeBooking();
      addToast("Appointment booked successfully!", "success");
    },
    onError: (error) => {
      addToast(error.message || "Failed to book appointment. Please try again.", "error");
    },
  });

  // Step definitions
  const steps = [
    { id: "doctor", label: "Doctor", subtitle: "Select provider" },
    { id: "datetime", label: "Date & Time", subtitle: "Pick schedule" },
    { id: "patient", label: "Patient Info", subtitle: "Your details" },
    { id: "review", label: "Review", subtitle: "Confirm booking" },
  ];

  // Handle next button click
  const handleNext = () => {
    if (validateCurrentStep()) {
      nextStep();
    }
  };

  // Handle final confirmation
  const handleConfirm = () => {
    if (validateCurrentStep()) {
      mutation.mutate(bookingData);
    }
  };

  // Handle starting a new booking
  const handleBookAnother = () => {
    resetBooking();
    navigate("/book");
  };

  // Render current step component
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <DoctorSelectionStep />;
      case 1:
        return <DateTimeStep />;
      case 2:
        return <PatientInfoStep />;
      case 3:
        return <ReviewStep onEdit={goToStep} />;
      default:
        return null;
    }
  };

  // Success state
  if (isCompleted) {
    return (
      <div className="page booking">
        <div className="success-container">
          <div className="success-icon" aria-hidden="true">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h1 className="success-title">Appointment Confirmed!</h1>
          <p className="success-message">
            Your appointment has been successfully booked. A confirmation has been sent to{" "}
            <strong>{bookingData.patientEmail}</strong> via {bookingData.contactPreference.toLowerCase()}.
          </p>
          <div className="success-actions">
            <button
              type="button"
              className="primary"
              onClick={handleBookAnother}
            >
              Book Another Appointment
            </button>
            <button
              type="button"
              className="ghost"
              onClick={() => navigate("/appointments")}
            >
              View My Appointments
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main booking flow
  return (
    <div className="page booking">
      {/* Page Header */}
      <header className="page-header">
        <div>
          <h1>Book an Appointment</h1>
          <p className="subtle">
            Complete the steps below. Your progress is automatically saved.
          </p>
        </div>
      </header>

      {/* Stepper */}
      <Stepper
        steps={steps}
        currentStep={currentStep}
        onStepClick={goToStep}
        allowNavigation={true}
      />

      {/* Step Content */}
      <section className="booking-panel">
        {renderStep()}
      </section>

      {/* Navigation Actions */}
      <div className="booking-actions">
        <button
          type="button"
          className="ghost action-back"
          onClick={prevStep}
          disabled={currentStep === 0}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back
        </button>

        {currentStep < steps.length - 1 ? (
          <button
            type="button"
            className="primary action-next"
            onClick={handleNext}
          >
            Continue
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            className="primary action-confirm"
            onClick={handleConfirm}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <>
                <span className="spinner-small" aria-hidden="true"></span>
                Confirming...
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Confirm Booking
              </>
            )}
          </button>
        )}
      </div>

      {/* Error Display */}
      {mutation.isError && (
        <div className="booking-error" role="alert">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          <p>
            Failed to confirm appointment. Please try again or contact support if the problem persists.
          </p>
        </div>
      )}
    </div>
  );
}
