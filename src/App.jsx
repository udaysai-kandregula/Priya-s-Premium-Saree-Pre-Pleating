import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import FullGallery from './pages/FullGallery';
import Dashboard from './pages/Dashboard';
import PreLoader from './components/PreLoader';
import './App.css';

function App() {
  const [showPreloader, setShowPreloader] = useState(window.location.pathname !== '/dashboard');

  return (
    <Router>
      <div className="app">
        {showPreloader && <PreLoader onComplete={() => setShowPreloader(false)} />}
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<FullGallery />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
