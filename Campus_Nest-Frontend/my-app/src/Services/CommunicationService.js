import axios from 'axios';

const API_URL = 'http://localhost:8080/communications';

export const createNewEntry = (newEntry) => axios.post(`${API_URL}/createEntry`, newEntry)

export const getCommunicationsByOwnerId = (ownerId) => axios.get(`${API_URL}/getCommunicationsByOwnerId/${ownerId}`);

export const getCommunicationsByPropertyId = (propertyId) => axios.get(`${API_URL}/getCommunicationsByPropertyId/${propertyId}`);

export const getCommunicationsByUserId = (userId) => axios.get(`${API_URL}/getCommunicationsByUserId/${userId}`);
