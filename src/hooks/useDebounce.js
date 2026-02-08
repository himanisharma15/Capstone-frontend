import { useState, useEffect, useRef } from "react";

/**
 * Custom hook for debouncing input values
 * 
 * Purpose: Delay API calls until user stops typing
 * This improves performance and reduces unnecessary API requests
 * 
 * @param {string} value - The value to debounce
 * @param {number} delay - Delay in milliseconds (default: 300ms)
 * @returns {string} - Debounced value
 * 
 * Example:
 * const [searchTerm, setSearchTerm] = useState("");
 * const debouncedSearch = useDebounce(searchTerm, 300);
 * // API call only triggers after user stops typing for 300ms
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set up a timer to update debounced value after delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Clean up timer if value changes before delay completes
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Custom hook for lazy loading images with fallback
 * 
 * Purpose: Show placeholder while image loads, handle errors gracefully
 * 
 * @param {string} src - Image source URL
 * @param {string} fallback - Fallback image URL or placeholder
 * @returns {Object} { imageSrc, isLoading, hasError }
 * 
 * Example:
 * const { imageSrc, isLoading, hasError } = useLazyImage(doctor.image, fallbackAvatar);
 */
export function useLazyImage(src, fallback) {
  const [imageSrc, setImageSrc] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (!src) {
      setImageSrc(fallback);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setHasError(false);

    // Create an image element to preload
    const img = new Image();
    imgRef.current = img;

    img.onload = () => {
      setImageSrc(src);
      setIsLoading(false);
    };

    img.onerror = () => {
      setImageSrc(fallback);
      setIsLoading(false);
      setHasError(true);
    };

    img.src = src;

    // Cleanup
    return () => {
      if (imgRef.current) {
        imgRef.current.onload = null;
        imgRef.current.onerror = null;
      }
    };
  }, [src, fallback]);

  return { imageSrc, isLoading, hasError };
}

/**
 * Custom hook for managing focus trap in modals/overlays
 * 
 * Purpose: Keep keyboard focus within a container for accessibility
 * 
 * @param {boolean} isActive - Whether the focus trap should be active
 * @returns {Object} ref - Ref to attach to the container element
 */
export function useFocusTrap(isActive) {
  const ref = useRef(null);

  useEffect(() => {
    if (!isActive || !ref.current) return;

    const container = ref.current;
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTab = (e) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    container.addEventListener('keydown', handleTab);
    firstElement?.focus();

    return () => {
      container.removeEventListener('keydown', handleTab);
    };
  }, [isActive]);

  return ref;
}
