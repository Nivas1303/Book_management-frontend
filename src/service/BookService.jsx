import axios from 'axios';

const API_URL = 'http://localhost:8080/api/books';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
};

export const getAllBooks = () => axios.get(`${API_URL}/getall`, getAuthHeader());
export const createBook = (book) => axios.post(`${API_URL}`, book, getAuthHeader());
export const updateBook = (id, book) => axios.put(`${API_URL}/update/book/${id}`, book, getAuthHeader());
export const deleteBook = (id) => axios.delete(`${API_URL}/delete/${id}`, getAuthHeader());
export const searchBooks = (keyword) => axios.get(`${API_URL}/search?keyword=${keyword}`, getAuthHeader());
export const sortBooks = () => axios.get(`${API_URL}/sort`, getAuthHeader());
export const filterBooks = (genre) => axios.get(`${API_URL}/filter?genre=${genre}`, getAuthHeader());

export const createAuthor = (author) => axios.post(`${API_URL}/author`, author, getAuthHeader());
export const updateAuthor = (id, author) => axios.put(`${API_URL}/update/author/${id}`, author, getAuthHeader());
