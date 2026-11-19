import axios from 'axios';
import { seedNeighborhoods, matchLocally } from './seed';

// ✅ Use the deployed backend URL
const API_URL = 'https://neighborfit-cwx9.onrender.com';

export const fetchNeighborhoods = async () => {
  try {
    const response = await axios.get(`${API_URL}/neighborhoods`, { timeout: 8000 });
    return response.data;
  } catch (error) {
    // Free-tier host asleep or database offline: fall back to the bundled list.
    console.warn('Neighborhoods API unavailable, using bundled snapshot:', error.message);
    return seedNeighborhoods;
  }
};

export const matchNeighborhood = async (userPreferences) => {
  try {
    const response = await axios.post(`${API_URL}/match`, userPreferences, { timeout: 8000 });
    return response.data;
  } catch (error) {
    console.warn('Match API unavailable, scoring locally:', error.message);
    return matchLocally(userPreferences);
  }
};
