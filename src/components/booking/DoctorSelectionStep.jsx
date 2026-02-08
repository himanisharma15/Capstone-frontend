import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchDoctors, fetchReferenceData } from "../../api/api";
import { useDebounce } from "../../hooks/useDebounce";
import { useBooking } from "../../context/BookingContext";
import DoctorCard, { DoctorCardSkeleton } from "../DoctorCard";
import SearchInput from "../SearchInput";

/**
 * DoctorSelectionStep Component
 * 
 * Purpose: First step in booking flow - select a doctor
 * Features:
 * - Searchable doctor cards with filters
 * - Real-time debounced search
 * - Loading skeletons
 * - Empty and error states
 * - Visual selection feedback
 */

export default function DoctorSelectionStep() {
  const { bookingData, setField, errors } = useBooking();
  const [searchQuery, setSearchQuery] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("");

  const debouncedSearch = useDebounce(searchQuery, 300);

  // Fetch reference data
  const { data: reference = { specialties: [], locations: [] } } = useQuery({
    queryKey: ["reference"],
    queryFn: fetchReferenceData,
  });

  // Fetch doctors with filters
  const {
    data: doctors = [],
    isLoading,
    isError,
    isFetching,
  } = useQuery({
    queryKey: ["doctors", { 
      query: debouncedSearch, 
      specialty, 
      location 
    }],
    queryFn: () => fetchDoctors({ 
      query: debouncedSearch, 
      specialty, 
      location 
    }),
    placeholderData: (prev) => prev,
  });

  // Get selected doctor details
  const selectedDoctor = useMemo(
    () => doctors.find((doc) => doc.id === bookingData.doctorId),
    [doctors, bookingData.doctorId]
  );

  const handleDoctorSelect = (doctor) => {
    setField("doctorId", doctor.id);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSpecialty("");
    setLocation("");
  };

  const hasActiveFilters = searchQuery || specialty || location;

  return (
    <div className="booking-step">
      <div className="step-header">
        <h2 className="step-title">Select Your Doctor</h2>
        <p className="step-description">
          Search by name or specialty, then filter by location to find the right healthcare provider.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="step-filters">
        <SearchInput
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search doctors by name or specialty..."
          isLoading={isFetching && hasActiveFilters}
          autoFocus={true}
        />

        <div className="filter-row">
          <label className="field field-inline">
            <span className="field-label-small">Specialty</span>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="select-compact"
            >
              <option value="">All specialties</option>
              {reference.specialties.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="field field-inline">
            <span className="field-label-small">Location</span>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="select-compact"
            >
              <option value="">All locations</option>
              {reference.locations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="ghost clear-filters-compact"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      {!isLoading && (
        <div className="step-results-count">
          <span className="results-text">
            {doctors.length} {doctors.length === 1 ? "doctor" : "doctors"} available
          </span>
        </div>
      )}

      {/* Error Message */}
      {errors.doctorId && (
        <div className="inline-error" role="alert">
          {errors.doctorId}
        </div>
      )}

      {/* Doctor Cards Grid */}
      <div className="doctor-cards-container">
        {isLoading ? (
          <div className="doctor-grid">
            {[...Array(6)].map((_, index) => (
              <DoctorCardSkeleton key={index} />
            ))}
          </div>
        ) : isError ? (
          <div className="error-state-inline" role="alert">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <h3>Unable to load doctors</h3>
            <p>Please check your connection and try again</p>
          </div>
        ) : doctors.length > 0 ? (
          <div className="doctor-grid">
            {doctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                isSelected={bookingData.doctorId === doctor.id}
                onSelect={handleDoctorSelect}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state-inline">
            <div className="empty-icon" aria-hidden="true">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3>No doctors found</h3>
            <p>Try adjusting your search criteria or clearing filters</p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="primary"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Selected Doctor Summary */}
      {selectedDoctor && (
        <div className="selected-summary">
          <p className="selected-label">Selected doctor:</p>
          <div className="selected-info">
            <img 
              src={selectedDoctor.image} 
              alt=""
              className="selected-avatar"
            />
            <div>
              <p className="selected-name">{selectedDoctor.name}</p>
              <p className="selected-meta">
                {selectedDoctor.specialty} · {selectedDoctor.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
