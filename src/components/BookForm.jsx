import React, { useState } from 'react';
import axios from 'axios';
import './BookForm.css';

const BookForm = ({ refreshBooks }) => {
  const [book, setBook] = useState({
    id: '',
    title: '',
    genre: '',
    publishyear: '',
    price: '',
    authorId: ''
  });

  const getAuthHeader = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  });

  const handleCreate = async () => {
    try {
      await axios.post('http://localhost:8080/api/books', book, getAuthHeader());
      refreshBooks();
      alert('Book created successfully!');
    } catch (error) {
      console.error('Create failed:', error.response?.data || error.message);
      alert('Failed to create book.');
    }
  };

  const handleUpdate = async () => {
    try {
      const updateDTO = {
        title: book.title,
        genre: book.genre,
        publishyear: parseInt(book.publishyear),
        price: parseFloat(book.price)
      };

      await axios.put(
        `http://localhost:8080/api/books/update/book/${book.id}`,
        updateDTO,
        getAuthHeader()
      );
      refreshBooks();
      alert('Book updated successfully!');
    } catch (error) {
      console.error('Update failed:', error.response?.data || error.message);
      alert('Failed to update book.');
    }
  };

  return (
    <div className="book-form-container">
      <h2>Book Form</h2>
      <input
        placeholder="ID (for update)"
        value={book.id}
        onChange={e => setBook({ ...book, id: e.target.value })}
      />
      <input
        placeholder="Title"
        value={book.title}
        onChange={e => setBook({ ...book, title: e.target.value })}
      />
      <input
        placeholder="Genre"
        value={book.genre}
        onChange={e => setBook({ ...book, genre: e.target.value })}
      />
      <input
        placeholder="Publish Year"
        value={book.publishyear}
        onChange={e => setBook({ ...book, publishyear: e.target.value })}
      />
      <input
        placeholder="Price"
        value={book.price}
        onChange={e => setBook({ ...book, price: e.target.value })}
      />
      <input
        placeholder="Author ID"
        value={book.authorId}
        onChange={e => setBook({ ...book, authorId: e.target.value })}
      />
      <button onClick={handleCreate}>Create Book</button>
      <button onClick={handleUpdate}>Update Book</button>
    </div>
  );
};

export default BookForm;
