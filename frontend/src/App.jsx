import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import ShowBooks from './pages/ShowBooks';
import CreateBook from './pages/CreateBook';
import UpdateBook from './pages/UpdateBook';
import DeleteBook from './pages/DeleteBook';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/books/detail/:id" element={<ShowBooks />} />
      <Route path="/books/create" element={<CreateBook />} />
      <Route path="/books/update/:id" element={<UpdateBook />} />
      <Route path="/books/delete/:id" element={<DeleteBook />} />
    </Routes>
  );
}

export default App;
