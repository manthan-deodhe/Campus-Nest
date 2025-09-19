import axios from 'axios';

const API_URL = 'http://localhost:8080/media';

// Fetch Media By Property ID
export const getMediaForProperty = (propId) => axios.get(`${API_URL}/getMediaForProperty/${propId}`);

// Upload Media
export const createMedia = async (propId, mediaFiles) => {
  const formData = new FormData();
  mediaFiles.forEach(file => {
    formData.append('mediaFiles', file); 
  });

  try {
    const response = await axios.post(`${API_URL}/uploadMedia/${propId}`, formData);
    return response.data; 
  } catch (error) {
    console.error('Error uploading media:', error.response ? error.response.data : error.message);
    throw error; 
  }
};

// Delete a media
export const deleteMedia = (mediaId) => axios.delete(`${API_URL}/deleteMedia/${mediaId}`);

//Get Media
export const getMediaById = (mediaId) => axios.get(`${API_URL}/getMedia/${mediaId}`);
