import axios from 'axios';
const API_URL = 'http://localhost:8080/users';

// Save a new User
export const createUser = (user) => axios.post(API_URL, user);

// Fetch all Users
export const getUsers = () => axios.get(API_URL);

// Fetch User by ID
export const getUser = (userId) => axios.get(`${API_URL}/${userId}`);

// Login user
export const loginUser = (user) =>
    axios.post(`${API_URL}/loginUser`, user, { timeout: 5000 }); // 5 seconds timeout
  
export const updateUser = (userId, user) => {
    return axios.put(`${API_URL}/updateUser/${userId}`, user);
};

export const requestToSwitchToVerifier = (userId) => axios.patch(`${API_URL}/requestToSwitchToVerifier/${userId}`);

export const confirmSwitchToVerifier = (userId) => axios.patch(`${API_URL}/confirmSwitchToVerifier/${userId}`);

export const rejectSwitchToVerifier = (userId) => axios.patch(`${API_URL}/rejectSwitchToVerifier/${userId}`);

export const likeProperty = ({propId, userId}) => axios.patch(`${API_URL}/like/property`, {propId,userId});

export const unLikeProperty = ({propId, userId}) => axios.patch(`${API_URL}/unLike/property`, {propId,userId} );

export const getAllRequestedUsers = () => axios.get(`${API_URL}/get/All/Requests`);

export const sendEmailForRequest = (userId) => axios.patch(`${API_URL}/sendEmailRequest/${userId}`);

//Change email  by Password
export const changePasswordByEmail = (email, newPassword) =>  axios.put(`${API_URL}/changePassword/byEmail`, { email, newPassword });

export const blockUser = (userId) => axios.put(`${API_URL}/block/${userId}`);

export const unBlockUser = (userId) => axios.put(`${API_URL}/unblock/${userId}`);

// Fetch all Verifiers
export const getAllVerifiers = () => axios.get(`${API_URL}/getAll/Verifiers`);