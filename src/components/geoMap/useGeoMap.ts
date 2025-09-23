import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useMap } from "react-leaflet";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import { useBreakpoints, generateRandomPoints, useOnClickOutSide } from "../../hooks";
import type { UserPoints } from "../../ts/types/userPoints";
import type { randomLocation } from "../../ts/types/randomLocation";
import storeImage from "../../../public/icon/icon-user-marker.png";
import storeImage1 from "../../../public/icon/icon-suggest-marker.png";

// Default icon configuration for user location marker
const DefaultIcon = L.icon({
  iconUrl: storeImage,
  shadowUrl: iconShadow,
  iconSize: [30, 42],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Custom icon configuration for random location on the map
const RandomPointIcon = L.icon({
  iconUrl: storeImage1,
  shadowUrl: iconShadow,
  iconSize: [25, 35],
  iconAnchor: [10, 35],
  popupAnchor: [1, -30],
  shadowSize: [35, 35],
});

// Set default icon for all Leaflet markers globally
L.Marker.prototype.options.icon = DefaultIcon;

/**
 * MapController Component - Handles map view control (zoom, center, bounds)
 * This component uses the useMap hook to control the map instance
 */
function MapController({
  center,
  zoom,
  bounds,
}: {
  center: [number, number];
  zoom?: number;
  bounds?: L.LatLngBounds;
}) {
  const map = useMap();

  useEffect(() => {
    if (bounds) {
      // Zoom to specified bounds (5km radius) with padding
      map.fitBounds(bounds, { padding: [20, 20] });
    } else if (center && zoom) {
      // Set view to center with specific zoom level
      map.setView(center, zoom);
    }
  }, [map, center, zoom, bounds]);

  return null;
}

/**
 * useGeoMap Custom Hook - Main hook for geolocation and map functionality
 * Handles location detection, error states, and map data management
 */
const useGeoMap = () => {
  // Default position (Tehran coordinates) as fallback
  const defaultPosition: [number, number] = [35.6892, 51.389];
  
  // State management for various map and location data
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [locationType, setLocationType] = useState<"gps" | "ip" | "default">("default");
  const [randomPoints, setRandomPoints] = useState<randomLocation[]>([]);
  const [mapBounds, setMapBounds] = useState<L.LatLngBounds | null>(null);
  
  // Ref for detecting clicks outside the details card
  const detailsCardRef = useRef<HTMLDivElement>(null);
  const [selectedLocation, setSelectedLocation] = useState<randomLocation | null>(null);
  
  // Close details card when clicking outside
  useOnClickOutSide(detailsCardRef, () => setSelectedLocation(null));
  
  // Radius in meters (5km)
  const radiusInMeters = 5000;
  
  // Responsive breakpoint detection
  const { isMd } = useBreakpoints();

  /**
   * Creates bounds for a 5km radius around the center point
   * Converts meters to degrees for geographic coordinates
   */
  const createBounds = (center: [number, number]): L.LatLngBounds => {
    const [lat, lng] = center;
    const radiusInDegrees = radiusInMeters / 111000; // Approximate conversion

    return L.latLngBounds(
      [lat - radiusInDegrees, lng - radiusInDegrees],
      [lat + radiusInDegrees, lng + radiusInDegrees]
    );
  };

  /**
   * Fetches user location based on IP address as fallback method
   * Uses ipapi.co service for IP-based geolocation
   */
  const getLocationByIP = async (): Promise<UserPoints> => {
    try {
      // TODO: Replace with axios
      const response = await fetch("https://ipapi.co/json/");
      const data = await response.json();

      return {
        latitude: data.latitude,
        longitude: data.longitude,
        city: data.city,
        country: data.country_name,
        accuracy: 50000, // Lower accuracy in meters
      };
    } catch (error) {
      console.warn("IP location failed, using default", error);
      // Return default Tehran location as ultimate fallback
      return {
        latitude: 35.6892,
        longitude: 51.389,
        city: "Tehran",
        country: "Iran",
        accuracy: 100000,
      };
    }
  };

  // Main initialization effect - runs once on component mount
  useEffect(() => {
    const initializeLocation = async () => {
      setLoading(true);

      // Check if browser supports geolocation API
      if (!("geolocation" in navigator)) {
        console.warn("Geolocation is not supported by this browser.");
        const ipLocation = await getLocationByIP();
        const centerPosition: [number, number] = [
          ipLocation.latitude,
          ipLocation.longitude,
        ];
        
        // Set state with IP-based location
        setPosition(centerPosition);
        setRandomPoints(generateRandomPoints(centerPosition, 20, radiusInMeters));
        setMapBounds(createBounds(centerPosition));
        setLocationType("ip");
        setError("مرورگر شما از GPS پشتیبانی نمی‌کند. از موقعیت تقریبی استفاده شد.");
        setLoading(false);
        return;
      }

      // Geolocation options for better performance
      const options: PositionOptions = {
        enableHighAccuracy: false, // Better performance with false
        timeout: 10000, // 10 second timeout
        maximumAge: 500000, // 5 minute cache
      };

      // Fallback timeout in case GPS takes too long
      const fallbackTimeout = setTimeout(async () => {
        const ipLocation = await getLocationByIP();
        const centerPosition: [number, number] = [
          ipLocation.latitude,
          ipLocation.longitude,
        ];
        
        setPosition(centerPosition);
        setRandomPoints(generateRandomPoints(centerPosition, 20, radiusInMeters));
        setMapBounds(createBounds(centerPosition));
        setLocationType("ip");
        setError("دریافت موقعیت زمان‌بر شد. از موقعیت تقریبی استفاده شد.");
        setLoading(false);
      }, 8000); // 8 second fallback

      // Attempt to get precise GPS location
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          // Success callback - GPS location obtained
          clearTimeout(fallbackTimeout);
          const { latitude, longitude } = pos.coords;
          const centerPosition: [number, number] = [latitude, longitude];
          
          setPosition(centerPosition);
          setRandomPoints(generateRandomPoints(centerPosition, 20, radiusInMeters));
          setMapBounds(createBounds(centerPosition));
          setLocationType("gps");
          setError(null);
          setLoading(false);
        },
        async (error) => {
          // Error callback - GPS failed, fallback to IP
          clearTimeout(fallbackTimeout);
          const ipLocation = await getLocationByIP();
          const centerPosition: [number, number] = [
            ipLocation.latitude,
            ipLocation.longitude,
          ];
          
          setPosition(centerPosition);
          setRandomPoints(generateRandomPoints(centerPosition, 20, radiusInMeters));
          setMapBounds(createBounds(centerPosition));
          setLocationType("ip");

          // User-friendly error messages based on error code
          let errorMessage = "خطا در دریافت موقعیت دقیق";
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = "دسترسی به موقعیت مکانی رد شد. از موقعیت تقریبی استفاده شد.";
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = "اطلاعات موقعیت در دسترس نیست از موقعیت پیش فرض استفاده شد.";
              break;
            case error.TIMEOUT:
              errorMessage = "دریافت موقعیت زمان‌بر شد. از موقعیت تقریبی استفاده شد.";
              break;
            default:
              errorMessage = `خطا در دریافت موقعیت: ${error.message}. از موقعیت تقریبی استفاده شد.`;
          }

          setError(errorMessage);
          setLoading(false);
        },
        options
      );
    };

    initializeLocation();
  }, []); // Empty dependency array - runs only once

  // Current center point (user position or default)
  const center: [number, number] = position ?? defaultPosition;

  // Return all state and functions for component usage
  return {
    selectedLocation,
    RandomPointIcon,
    radiusInMeters,
    defaultPosition,
    detailsCardRef,
    locationType,
    randomPoints,
    position,
    mapBounds,
    loading,
    center,
    error,
    isMd,
    setSelectedLocation,
    MapController,
  };
};

export default useGeoMap;