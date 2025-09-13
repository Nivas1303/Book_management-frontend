import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllBooks, deleteBook } from '../service/BookService';

import BookForm from './BookForm';
import AuthorForm from './AuthorForm';
import SearchSortFilter from './SearchSortFilter';
import './Dashboard.css';

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [showForms, setShowForms] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const navigate = useNavigate();

  const fetchBooks = async () => {
    const response = await getAllBooks();
    setBooks(response.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    await deleteBook(id);
    fetchBooks();
  };

  const toggleForms = () => {
    setShowForms(!showForms);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search books..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>
        <div className="header-buttons">
          <div className="hamburger-menu" onClick={toggleForms}>
            ☰
          </div>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className={`form-section ${showForms ? 'active' : ''}`}>
        <BookForm refreshBooks={fetchBooks} />
        <AuthorForm />
      </div>

      <SearchSortFilter setBooks={setBooks} />

      <div className="book-list">
        {books
          .filter((book) =>
            book.title.toLowerCase().includes(searchKeyword.toLowerCase())
          )
          .map((book) => (
            <div key={book.id} className="book-card">
              <h3>{book.title}</h3>
              <p>Author: {book.author.name}</p>
              <p>Genre: {book.genre}</p>
              <p>Price: ₹{book.price}</p>
              <button onClick={() => handleDelete(book.id)}>Delete</button>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Dashboard;
