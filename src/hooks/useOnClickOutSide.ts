import { useEffect } from 'react';
import type { RefObject } from 'react';

/**
 * useOnClickOutside Custom Hook - Detects clicks outside a specified element
 * 
 * This hook provides a way to execute a callback function when a user clicks
 * outside of a referenced DOM element. Commonly used for closing modals, dropdowns,
 * popovers, or any component that should dismiss when interacting outside its boundaries.
 * 
 * @param ref - React ref object pointing to the target element to monitor
 * @param callback - Function to execute when a click outside the element is detected
 * @returns void
 * 
 * @example
 * // Usage in a modal component
 * const modalRef = useRef<HTMLDivElement>(null);
 * useOnClickOutside(modalRef, () => setIsOpen(false));
 * 
 */

 const useOnClickOutside = (
  ref: RefObject<HTMLElement | null>,
  callback: () => void
): void => {
  useEffect(() => {
    /**
     * Event handler for detecting clicks outside the target element
     * @param event - Mouse event object
     */
    function handleClickOutside(event: MouseEvent): void {
      // Check if the click occurred outside the referenced element
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    }

    // Add event listener to document for mousedown events
    // Using mousedown instead of click for faster response
    document.addEventListener('mousedown', handleClickOutside);

    // Cleanup function - remove event listener when component unmounts or dependencies change
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [ref, callback]); // Re-run effect if ref or callback changes
};
export default useOnClickOutside;