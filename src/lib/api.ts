// src/lib/api.ts
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const res = await axios.post(`${API_BASE_URL}/quote/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data; // { url }
};

export const submitQuote = async (data: any) => {
  const res = await axios.post(`${API_BASE_URL}/quote`, data);
  return res.data;
};
