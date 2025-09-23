import { MOCK_RANDOM_POINTS_NAME } from "../services/MockData";
import type { randomLocation } from "../ts/types/randomLocation";

/**
 * Generates random geographic points within a specified radius around a center coordinate
 * 
 * This function creates random location points for simulating nearby places, stores,
 * or points of interest around a given center point using a circular distribution pattern.
 * 
 * @param center - The central coordinate [latitude, longitude] around which points are generated
 * @param count - Number of random points to generate
 * @param radiusMeters - Radius in meters within which points should be generated
 * @returns Array of randomLocation objects with unique IDs, coordinates, and random names
 * 
 * @example
 * // Generate 10 random points within 5km of Tehran
 * const points = useGenerateRandomPoints([35.6892, 51.389], 10, 5000);
 * 
 * @example
 * // Result structure:
 * [
 *   {
 *     id: 1,
 *     position: [35.695, 51.395],
 *     name: "Coffee Shop"
 *   }
 * ]
 */

const generateRandomPoints = ( 
  center: [number, number],
  count: number,
  radiusMeters: number
): randomLocation[] => {
  const points: randomLocation[] = [];
  const [centerLat, centerLng] = center;

  // Convert meters to degrees (approximate conversion for latitude)
  // 111,000 meters ≈ 1 degree of latitude (varies by location)
  const radiusInDegrees = radiusMeters / 111000;

  // Generate specified number of random points
  for (let i = 0; i < count; i++) {
    // Generate random distance from center (0 to max radius)
    const distance = Math.random() * radiusInDegrees;
    
    // Generate random angle in radians (0 to 2π) for circular distribution
    const angle = Math.random() * 2 * Math.PI;

    // Calculate new coordinates using polar to Cartesian conversion
    // Latitude component (north-south movement)
    const lat = centerLat + distance * Math.cos(angle);
    // Longitude component (east-west movement) - adjusted for latitude
    const lng = centerLng + distance * Math.sin(angle);

    // Select random name from predefined mock data
    const randomName = MOCK_RANDOM_POINTS_NAME[
      Math.floor(Math.random() * MOCK_RANDOM_POINTS_NAME.length)
    ];

    // Create and add the random point to results
    points.push({
      id: i + 1, // Sequential ID starting from 1
      position: [lat, lng], // Generated coordinates [latitude, longitude]
      name: randomName, // Randomly selected name from mock data
    });
  }

  return points;
};

export default generateRandomPoints;