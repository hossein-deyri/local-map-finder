"use client";

import { useMediaQuery } from "@mui/material";
import type { Theme } from "@mui/material/styles";

/**
 * useBreakpoints Custom Hook - Responsive breakpoint detection for Material-UI
 * 
 * This hook provides boolean values indicating which breakpoints are currently active.
 * It uses MUI's useMediaQuery to detect screen size changes and respond accordingly.
 * 
 * @returns {Object} Breakpoint status object containing boolean values for each breakpoint
 * @property {boolean} isXl - True if screen width is ≥ xl breakpoint (1200px+)
 * @property {boolean} isLg - True if screen width is ≥ lg breakpoint (992px+)
 * @property {boolean} isMd - True if screen width is ≥ md breakpoint (768px+)
 * @property {boolean} isSm - True if screen width is ≥ sm breakpoint (576px+)
 * @property {boolean} isXs - True if screen width is ≥ xs breakpoint (0px+, always true)
 * 
 * @example
 * const { isMd, isLg } = useBreakpoints();
 * 
 * // Use in components for responsive behavior
 * const fontSize = isLg ? "24px" : isMd ? "20px" : "16px";
 */

const useBreakpoints = () => {
  // Detect extra-large screens (1200px and above)
  const isXl = useMediaQuery((theme: Theme) => theme.breakpoints.up("xl"));
  
  // Detect large screens (992px and above)
  const isLg = useMediaQuery((theme: Theme) => theme.breakpoints.up("lg"));
  
  // Detect medium screens (768px and above)
  const isMd = useMediaQuery((theme: Theme) => theme.breakpoints.up("md"));
  
  // Detect small screens (576px and above)
  const isSm = useMediaQuery((theme: Theme) => theme.breakpoints.up("sm"));
  
  // Detect extra-small screens (0px and above - always true)
  const isXs = useMediaQuery((theme: Theme) => theme.breakpoints.up("xs"));

  return { 
    isXl, 
    isLg, 
    isMd, 
    isSm, 
    isXs 
  };
};

export default useBreakpoints;