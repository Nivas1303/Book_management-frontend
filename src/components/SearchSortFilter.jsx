import React, { useState } from 'react';
import axios from 'axios';
import './Dashboard.css';
import './SearchSortFilter.css'

const SearchSortFilter = ({ setBooks }) => {
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('');

  const token = localStorage.getItem('token'); 

  const headers = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const handleSearch = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/books/search?keyword=${keyword}`, headers);
      setBooks(response.data);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  const handleSort = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/books/sort', headers);
      setBooks(response.data);
    } catch (error) {
      console.error('Sort failed:', error);
    }
  };

  const handleFilter = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/books/filter?genre=${genre}`, headers);
      setBooks(response.data);
    } catch (error) {
      console.error('Filter failed:', error);
    }
  };

  return (
    <div className="search-sort-filter">
      <input
        type="text"
        placeholder="Search by keyword"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      <button onClick={handleSort}>Sort by Price</button>

      <input
        type="text"
        placeholder="Filter by genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />
      <button onClick={handleFilter}>Filter</button>
    </div>
  );
};

export default SearchSortFilter;
