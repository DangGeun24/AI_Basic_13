import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BoardList from './BoardList';
import BoardCreate from './BoardCreate';
import BoardDetail from './BoardDetail';
import BoardEdit from './BoardEdit';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BoardList />} />
        <Route path="/create" element={<BoardCreate />} />
        <Route path="/post/:id" element={<BoardDetail />} />
        <Route path="/edit/:id" element={<BoardEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
