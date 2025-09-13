import React, { useState } from 'react';
import axios from 'axios';
import './AuthorForm.css';

const AuthorForm = () => {
  const [author, setAuthor] = useState({
    id: '',
    name: '',
    emailId: '',
    about: ''
  });

  const getAuthHeader = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  });

  const handleCreate = async () => {
    try {
      await axios.post('http://localhost:8080/api/books/author', author, getAuthHeader());
      alert('Author created successfully!');
    } catch (error) {
      console.error('Create failed:', error.response?.data || error.message);
      alert('Failed to create author.');
    }
  };

  const handleUpdate = async () => {
    try {
      const updateDTO = {
        name: author.name,
        emailId: author.emailId,
        about: author.about
      };

      await axios.put(
        `http://localhost:8080/api/books/update/author/${author.id}`,
        updateDTO,
        getAuthHeader()
      );
      alert('Author updated successfully!');
    } catch (error) {
      console.error('Update failed:', error.response?.data || error.message);
      alert('Failed to update author.');
    }
  };

  return (
    <div className="author-form-container">
      <h2>Author Form</h2>
      <input
        placeholder="ID (for update)"
        value={author.id}
        onChange={e => setAuthor({ ...author, id: e.target.value })}
      />
      <input
        placeholder="Name"
        value={author.name}
        onChange={e => setAuthor({ ...author, name: e.target.value })}
      />
      <input
        placeholder="Email ID"
        value={author.emailId}
        onChange={e => setAuthor({ ...author, emailId: e.target.value })}
      />
      <input
        placeholder="About"
        value={author.about}
        onChange={e => setAuthor({ ...author, about: e.target.value })}
      />
      <button onClick={handleCreate}>Create Author</button>
      <button onClick={handleUpdate}>Update Author</button>
    </div>
  );
};

export default AuthorForm;
