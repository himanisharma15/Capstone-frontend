import { useLazyImage } from "../hooks/useDebounce";

/**
 * DoctorCard Component
 * 
 * Purpose: Display individual doctor information in a card format
 * Features:
 * - Lazy-loaded images with fallback
 * - Hover and selected states
 * - Rating display
 * - Next available slot
 * - Click to select functionality
 * 
 * Props:
 * @param {Object} doctor - Doctor data object
 * @param {boolean} isSelected - Whether this card is selected
 * @param {Function} onSelect - Callback when card is clicked
 * @param {string} className - Additional CSS classes
 */
export default function DoctorCard({ 
  doctor, 
  isSelected = false, 
  onSelect, 
  className = "" 
}) {
  const fallbackImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=10b981&color=fff&size=128&bold=true`;
  
  const { imageSrc, isLoading, hasError } = useLazyImage(
    doctor.image,
    fallbackImage
  );

  const handleClick = (e) => {
    // Prevent button inside card from triggering card click
    if (e.target.closest('button') && e.target.closest('button') !== e.currentTarget) {
      return;
    }
    
    if (onSelect) {
      onSelect(doctor);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick(e);
    }
  };

  return (
    <article 
      className={`doctor-card ${isSelected ? 'doctor-card-selected' : ''} ${className}`}
      onClick={handleClick}
      onKeyPress={handleKeyPress}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Select ${doctor.name}, ${doctor.specialty} specialist in ${doctor.location}`}
    >
      {/* Top indicator for selected state */}
      {isSelected && (
        <div className="doctor-card-selected-badge" aria-hidden="true">
          <span>✓</span>
          Selected
        </div>
      )}

      <div className="doctor-card-header">
        {/* Doctor Avatar with lazy loading */}
        <div className="doctor-avatar-container">
          {isLoading ? (
            <div className="doctor-avatar-skeleton" aria-label="Loading image">
              <div className="skeleton-shimmer"></div>
            </div>
          ) : (
            <img 
              src={imageSrc} 
              alt={`${doctor.name} profile`}
              className={`doctor-avatar ${hasError ? 'doctor-avatar-fallback' : ''}`}
              loading="lazy"
            />
          )}
        </div>

        {/* Doctor Info */}
        <div className="doctor-info">
          <h3>{doctor.name}</h3>
          <p className="subtle">
            {doctor.specialty} · {doctor.location}
          </p>
          <p className="meta">
            {doctor.clinic} · {doctor.experienceYears} yrs
          </p>
        </div>
      </div>

      {/* Rating and Availability */}
      <div className="doctor-meta">
        <span className="pill doctor-rating" aria-label={`Rating ${doctor.rating} out of 5`}>
          {doctor.rating}★
        </span>
        <span className="subtle" aria-label={`Next available on ${doctor.nextAvailable}`}>
          Next: {formatDate(doctor.nextAvailable)}
        </span>
      </div>

      {/* Action indicator */}
      <div className="doctor-card-action">
        {isSelected ? (
          <span className="doctor-card-action-text">Selected</span>
        ) : (
          <span className="doctor-card-action-text">Click to select</span>
        )}
      </div>
    </article>
  );
}

/**
 * Format date to readable string
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {string} - Formatted date (e.g., "Feb 10")
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  // Check if today
  if (date.toDateString() === today.toDateString()) {
    return "Today";
  }

  // Check if tomorrow
  if (date.toDateString() === tomorrow.toDateString()) {
    return "Tomorrow";
  }

  // Format as "Feb 10"
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/**
 * DoctorCardSkeleton Component
 * 
 * Purpose: Loading placeholder for doctor cards
 * Shows while data is being fetched
 */
export function DoctorCardSkeleton() {
  return (
    <article className="doctor-card doctor-card-skeleton" aria-busy="true" aria-label="Loading doctor">
      <div className="doctor-card-header">
        <div className="doctor-avatar-skeleton">
          <div className="skeleton-shimmer"></div>
        </div>
        <div className="doctor-info">
          <div className="skeleton-line skeleton-line-title"></div>
          <div className="skeleton-line skeleton-line-text"></div>
          <div className="skeleton-line skeleton-line-text-small"></div>
        </div>
      </div>
      <div className="doctor-meta">
        <div className="skeleton-pill"></div>
        <div className="skeleton-line skeleton-line-text-small"></div>
      </div>
      <div className="skeleton-line skeleton-line-button"></div>
    </article>
  );
}
