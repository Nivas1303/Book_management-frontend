import axios from 'axios';

const API_URL = 'http://localhost:8080/api/auth'; 

export const login = async (username, password) => {
  const response = await axios.post(`${API_URL}/login`, { username, password });
  const token = response.data.token;
  localStorage.setItem('token', token);
  return token;
};

export const signup = async (username, password) => {
  return await axios.post(`${API_URL}/signup`, { username, password });
};

export const getToken = () => localStorage.getItem('token');
