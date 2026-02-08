import { useBooking } from "../../context/BookingContext";

/**
 * PatientInfoStep Component
 * 
 * Purpose: Third step in booking flow - collect patient information
 * Features:
 * - Form validation with real-time feedback
 * - Required and optional fields
 * - Contact preference selection
 * - Accessible form inputs with proper labels
 * - Character count for text areas
 */

export default function PatientInfoStep() {
  const { bookingData, setField, errors } = useBooking();

  const handleChange = (field) => (e) => {
    setField(field, e.target.value);
  };

  return (
    <div className="booking-step">
      <div className="step-header">
        <h2 className="step-title">Patient Information</h2>
        <p className="step-description">
          Please provide the patient's details and reason for the visit.
        </p>
      </div>

      <div className="form-grid">
        {/* Patient Name */}
        <label className="field field-full">
          <span className="field-label">
            Full Name
            <span className="field-required" aria-label="required">*</span>
          </span>
          <input
            type="text"
            value={bookingData.patientName}
            onChange={handleChange("patientName")}
            placeholder="Enter patient's full name"
            className={errors.patientName ? "field-error" : ""}
            aria-invalid={Boolean(errors.patientName)}
            aria-describedby={errors.patientName ? "name-error" : undefined}
            autoComplete="name"
          />
          {errors.patientName && (
            <span className="field-error-message" id="name-error" role="alert">
              {errors.patientName}
            </span>
          )}
        </label>

        {/* Phone Number */}
        <label className="field">
          <span className="field-label">
            Phone Number
            <span className="field-required" aria-label="required">*</span>
          </span>
          <input
            type="tel"
            value={bookingData.patientPhone}
            onChange={handleChange("patientPhone")}
            placeholder="+1 (555) 123-4567"
            className={errors.patientPhone ? "field-error" : ""}
            aria-invalid={Boolean(errors.patientPhone)}
            aria-describedby={errors.patientPhone ? "phone-error" : undefined}
            autoComplete="tel"
          />
          {errors.patientPhone && (
            <span className="field-error-message" id="phone-error" role="alert">
              {errors.patientPhone}
            </span>
          )}
        </label>

        {/* Email */}
        <label className="field">
          <span className="field-label">
            Email Address
            <span className="field-required" aria-label="required">*</span>
          </span>
          <input
            type="email"
            value={bookingData.patientEmail}
            onChange={handleChange("patientEmail")}
            placeholder="patient@example.com"
            className={errors.patientEmail ? "field-error" : ""}
            aria-invalid={Boolean(errors.patientEmail)}
            aria-describedby={errors.patientEmail ? "email-error" : undefined}
            autoComplete="email"
          />
          {errors.patientEmail && (
            <span className="field-error-message" id="email-error" role="alert">
              {errors.patientEmail}
            </span>
          )}
        </label>

        {/* Reason for Visit */}
        <label className="field field-full">
          <span className="field-label">
            Reason for Visit
            <span className="field-required" aria-label="required">*</span>
          </span>
          <textarea
            value={bookingData.reason}
            onChange={handleChange("reason")}
            placeholder="Briefly describe the reason for this appointment (minimum 10 characters)"
            rows={3}
            className={errors.reason ? "field-error" : ""}
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? "reason-error reason-help" : "reason-help"}
          />
          <span className="field-helper" id="reason-help">
            {bookingData.reason.length}/200 characters
            {bookingData.reason.length < 10 && bookingData.reason.length > 0 && (
              <span className="helper-warning"> (minimum 10)</span>
            )}
          </span>
          {errors.reason && (
            <span className="field-error-message" id="reason-error" role="alert">
              {errors.reason}
            </span>
          )}
        </label>

        {/* Additional Notes (Optional) */}
        <label className="field field-full">
          <span className="field-label">
            Additional Notes
            <span className="field-optional">(optional)</span>
          </span>
          <textarea
            value={bookingData.notes}
            onChange={handleChange("notes")}
            placeholder="Any additional information or special requirements"
            rows={2}
          />
          <span className="field-helper">
            Share any allergies, medications, or special requirements
          </span>
        </label>

        {/* Contact Preference */}
        <label className="field field-full">
          <span className="field-label">
            Preferred Contact Method
          </span>
          <select
            value={bookingData.contactPreference}
            onChange={handleChange("contactPreference")}
          >
            <option value="Email">Email</option>
            <option value="SMS">Text Message (SMS)</option>
            <option value="Phone call">Phone Call</option>
          </select>
          <span className="field-helper">
            We'll use this method to send appointment confirmations and reminders
          </span>
        </label>
      </div>

      {/* Privacy Notice */}
      <div className="privacy-notice">
        <svg 
          className="privacy-icon" 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        <p className="privacy-text">
          Your information is secure and will only be used for healthcare purposes. 
          We comply with HIPAA regulations.
        </p>
      </div>
    </div>
  );
}
