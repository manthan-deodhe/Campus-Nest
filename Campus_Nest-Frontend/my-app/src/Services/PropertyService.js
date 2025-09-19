import axios from 'axios';

const API_URL = 'http://localhost:8080/properties';

export const createNewProperty = (property) => axios.post(API_URL, property)

export const getAllProperties = () => axios.get(API_URL);

export const getPropertyById = (propId) => axios.get(`${API_URL}/${propId}`);

export const updatePropertyById = (property) => axios.put(`${API_URL}/${property.id}`, property);

export const blockProperty = (propId) => axios.put(`${API_URL}/block/${propId}`);

export const unBlockProperty = (propId) => axios.put(`${API_URL}/unblock/${propId}`);

export const verifyProperty = (propId) => axios.put(`${API_URL}/verify/${propId}`);

export const unVerifyProperty = (propId) => axios.put(`${API_URL}/unVerify/${propId}`);

export const markPropertyAvailable = (propId) => axios.put(`${API_URL}/markAvailable/${propId}`);

export const markPropertyUnavailable = (propId) => axios.put(`${API_URL}/markUnavailable/${propId}`);

export const getAllUnblockedAndAvailableProperties = () => axios.get(`${API_URL}/getAll/UnblockedAndAvailableProperties`);

export const getAllPropertiesByOwnerId = (ownerId) => axios.get(`${API_URL}/getAllOwnerProperties/${ownerId}`);

export const getAllPropertiesByLocationAddress = (propertyLocation) => axios.post(`${API_URL}/getAllPropertiesByLocationAddress`, propertyLocation);

export const getAllLikedPropertiesByUserId = (userId) => axios.get(`${API_URL}/getAllLikedPropertiesByUserId/${userId}`);