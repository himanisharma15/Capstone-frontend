import { useState, useRef, useEffect } from "react";

/**
 * SearchInput Component
 * 
 * Purpose: Enhanced search input with clear functionality
 * Features:
 * - Clear button when input has value
 * - Loading indicator
 * - Accessible labels
 * - Auto-focus option
 * 
 * Props:
 * @param {string} value - Current search value
 * @param {Function} onChange - Callback when value changes
 * @param {string} placeholder - Placeholder text
 * @param {boolean} isLoading - Show loading indicator
 * @param {boolean} autoFocus - Auto-focus on mount
 * @param {string} className - Additional CSS classes
 */
export default function SearchInput({ 
  value, 
  onChange, 
  placeholder = "Search doctors by name or specialty...",
  isLoading = false,
  autoFocus = false,
  className = ""
}) {
  const inputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  const handleClear = () => {
    onChange({ target: { value: "" } });
    inputRef.current?.focus();
  };

  return (
    <div className={`search-input-container ${isFocused ? 'search-input-focused' : ''} ${className}`}>
      {/* Search Icon */}
      <div className="search-input-icon" aria-hidden="true">
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 20 20" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle 
            cx="9" 
            cy="9" 
            r="6" 
            stroke="currentColor" 
            strokeWidth="2"
          />
          <path 
            d="M14 14L18 18" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Input Field */}
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className="search-input-field"
        aria-label="Search doctors"
        autoComplete="off"
      />

      {/* Loading Indicator */}
      {isLoading && (
        <div className="search-input-loading" aria-label="Searching">
          <div className="search-spinner"></div>
        </div>
      )}

      {/* Clear Button */}
      {value && !isLoading && (
        <button
          type="button"
          onClick={handleClear}
          className="search-input-clear"
          aria-label="Clear search"
        >
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 16 16" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M4 4L12 12M12 4L4 12" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

/**
 * SearchStats Component
 * 
 * Purpose: Display search statistics (results count, timing)
 * 
 * Props:
 * @param {number} count - Number of results
 * @param {string} searchTerm - Current search term
 * @param {boolean} isSearching - Whether search is in progress
 */
export function SearchStats({ count, searchTerm, isSearching }) {
  if (isSearching) {
    return (
      <p className="search-stats" role="status" aria-live="polite">
        Searching...
      </p>
    );
  }

  if (!searchTerm) {
    return null;
  }

  return (
    <p className="search-stats" role="status" aria-live="polite">
      Found <strong>{count}</strong> {count === 1 ? 'doctor' : 'doctors'} 
      {searchTerm && ` for "${searchTerm}"`}
    </p>
  );
}
