// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PhotoList from './components/PhotoList';
import PhotoDetail from './components/PhotoDetail';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Nếu người dùng vào trang chủ (root), tự động chuyển hướng sang /photos */}
        <Route path="/" element={<Navigate to="/photos" replace />} />
        
        {/* Route hiển thị danh sách ảnh */}
        <Route path="/photos" element={<PhotoList />} />
        
        {/* Route hiển thị chi tiết ảnh (với tham số id) */}
        <Route path="/photos/:id" element={<PhotoDetail />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;