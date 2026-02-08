import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchDoctors, fetchReferenceData } from "../api/api";
import { useDebounce } from "../hooks/useDebounce";
import { useDoctorSelection } from "../context/DoctorSelectionContext";
import { useToast } from "../context/ToastContext";
import DoctorCard, { DoctorCardSkeleton } from "../components/DoctorCard";
import SearchInput, { SearchStats } from "../components/SearchInput";

/**
 * Search Page Component
 * 
 * Purpose: Doctor search and selection interface
 * Features:
 * - Real-time debounced search
 * - Filter by specialty and location
 * - Select doctor for booking
 * - Loading skeletons
 * - Empty states
 * - Responsive grid layout
 */
export default function Search() {
  const navigate = useNavigate();
  const { selectedDoctor, selectDoctor } = useDoctorSelection();
  const { addToast } = useToast();
  
  // Search and filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("");

  // Debounce search query and location to avoid excessive API calls
  const debouncedSearch = useDebounce(searchQuery, 300);
  const debouncedLocation = useDebounce(location, 400);

  // Fetch reference data (specialties, locations)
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
      location: debouncedLocation 
    }],
    queryFn: () => fetchDoctors({ 
      query: debouncedSearch, 
      specialty, 
      location: debouncedLocation 
    }),
    // Keep previous data while fetching new results
    placeholderData: (prev) => prev,
  });

  // Handle doctor selection
  const handleDoctorSelect = (doctor) => {
    selectDoctor(doctor);
    addToast(`${doctor.name} selected`, 'success');
    // Optional: Navigate to booking page after selection
    // navigate(`/book?doctorId=${doctor.id}`);
  };

  // Handle clear filters
  const handleClearFilters = () => {
    setSearchQuery("");
    setSpecialty("");
    setLocation("");
    addToast('Filters cleared', 'info');
  };

  // Check if any filters are active
  const hasActiveFilters = searchQuery || specialty || location;
  
  // Check if filters are being applied (debouncing in progress)
  const isFilteringLocation = location !== debouncedLocation;

  return (
    <div className="page search">
      {/* Page Header */}
      <header className="page-header">
        <div>
          <h1>Find the right doctor</h1>
          <p className="subtle">
            Search by name or specialty, then filter by location.
          </p>
        </div>
      </header>

      {/* Search and Filters Panel */}
      <section className="panel">
        <div className="search-form-container">
          {/* Search Input */}
          <div className="search-form-main">
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search doctors by name or specialty..."
              isLoading={isFetching && hasActiveFilters}
              autoFocus={false}
            />
          </div>

          {/* Filter Controls */}
          <form className="search-form" role="search">
            <label className="field">
              <span>Specialty</span>
              <select
                value={specialty}
                onChange={(event) => setSpecialty(event.target.value)}
                aria-label="Select specialty"
              >
                <option value="">All specialties</option>
                {reference.specialties.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Location</span>
              <input
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Enter your location (e.g., Noida, Gurgaon)..."
                aria-label="Enter your location"
                className="location-input"
                autoComplete="off"
              />
              {location && (
                <span className={`field-hint ${isFilteringLocation ? 'field-hint-loading' : ''}`}>
                  {isFilteringLocation ? (
                    <>Updating results...</>
                  ) : debouncedLocation ? (
                    <>📍 {debouncedLocation}</>
                  ) : null}
                </span>
              )}
            </label>

            {/* Clear Filters Button */}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="ghost clear-filters-btn"
                aria-label="Clear all filters"
              >
                Clear filters
              </button>
            )}
          </form>
        </div>

        {/* Search Stats */}
        <SearchStats 
          count={doctors.length} 
          searchTerm={debouncedSearch}
          isSearching={isFetching}
        />
      </section>

      {/* Results Panel */}
      <section className="panel">
        <div className="panel-header">
          <h2>Results</h2>
          <span 
            className={`pill ${doctors.length === 0 && !isLoading ? 'zero-results' : ''}`} 
            aria-live="polite"
          >
            {isLoading ? "Loading..." : `${doctors.length} matches`}
          </span>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="card-grid">
            {[...Array(6)].map((_, index) => (
              <DoctorCardSkeleton key={index} />
            ))}
          </div>
        ) : /* Error State */ isError ? (
          <div className="error-state" role="alert">
            <p>Unable to load doctors right now. Please try again later.</p>
          </div>
        ) : /* Results */ doctors.length > 0 ? (
          <div className="card-grid">
            {doctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                isSelected={selectedDoctor?.id === doctor.id}
                onSelect={handleDoctorSelect}
              />
            ))}
          </div>
        ) : /* Empty State */ (
          <div className="empty-state">
            <div className="empty-state-icon" aria-hidden="true"></div>
            <h3>No doctors found{debouncedLocation ? ` in ${debouncedLocation}` : ''}</h3>
            <p>
              {debouncedLocation 
                ? `We couldn't find any doctors in "${debouncedLocation}". Try a different location or broaden your search.`
                : 'We couldn\'t find any doctors matching your search criteria. Try adjusting your filters or search terms.'}
            </p>
            
            <div className="empty-state-suggestions">
              {debouncedLocation && (
                <div className="empty-state-suggestion">
                  Try nearby cities or check spelling of location
                </div>
              )}
              <div className="empty-state-suggestion">
                Try a broader specialty or location
              </div>
              <div className="empty-state-suggestion">
                Clear your search and start fresh
              </div>
              {!debouncedLocation && (
                <div className="empty-state-suggestion">
                  Check spelling or try different keywords
                </div>
              )}
            </div>

            <button 
              className="empty-state-cta"
              onClick={handleClearFilters}
              type="button"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      {/* Selected Doctor Footer (if doctor is selected) */}
      {selectedDoctor && (
        <div className="selected-doctor-footer">
          <div className="selected-doctor-info">
            <img 
              src={selectedDoctor.image} 
              alt={selectedDoctor.name}
              className="selected-doctor-avatar"
            />
            <div>
              <p className="selected-doctor-name">{selectedDoctor.name}</p>
              <p className="selected-doctor-meta">
                {selectedDoctor.specialty} · {selectedDoctor.location}
              </p>
            </div>
          </div>
          <button
            className="primary"
            onClick={() => navigate(`/book?doctorId=${selectedDoctor.id}`)}
          >
            Continue to booking
          </button>
        </div>
      )}
    </div>
  );
}
