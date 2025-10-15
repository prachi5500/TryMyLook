import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

// Upload image to backend
export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);

  const response = await apiClient.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

// Apply makeup to uploaded image
export const applyMakeup = async (imageId, product, shade, intensity) => {
  const response = await apiClient.post('/apply-makeup', {
    image_id: imageId,
    product,
    shade,
    intensity,
  });

  return response.data;
};

// Get available products
export const getProducts = async () => {
  const response = await apiClient.get('/products');
  return response.data.products;
};

// Get shades for a specific product
export const getShades = async (productId) => {
  const response = await apiClient.get(`/shades/${productId}`);
  return response.data.shades;
};

// export default {
//   uploadImage,
//   applyMakeup,
//   getProducts,
//   getShades,
// };