import axios from 'axios';
const API_URL = 'http://localhost:8080/ratings';

// Save a new entry
export const createEntry = (entry) => axios.post(`${API_URL}/createNewEntry`, entry);

export const getAllRatingsOfTheProperty = (propertyId) => axios.get(`${API_URL}/getAllRatingsOfTheProperty/${propertyId}`);

export const getAllTheHistoryOfTheVerifier = (verifierId) => axios.get(`${API_URL}/getAllTheHistoryOfTheVerifier/${verifierId}`);

export const getAllRatings = () => axios.get(`${API_URL}/getAllRatings`);

export const incentivizeTheVerifier = (propertyId) => axios.patch(`${API_URL}/incentivizeTheVerifier/${propertyId}`);

export const getAllTheIncentivizedRatingsByPropertyId = (verifierId) => axios.get(`${API_URL}/getAllTheIncentivizedRatingsByPropertyId/${verifierId}`);