import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import HomePage from './pages/HomePage';
import './App.css';


const App = () => {
  return (
    <Router>
    <Routes>
      <Route path="/sunny" element={<MainLayout />}>
        <Route index element={<HomePage />} />
      </Route>
      <Route path="/" element={<MainLayout />}>  
        <Route index element={<HomePage />} />
      </Route>
    </Routes>
  </Router>
  )
};

export default App;