import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppShell from './components/AppShell';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import AuctionDetailScreen from './components/AuctionDetailScreen';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/home" element={<AppShell><HomeScreen /></AppShell>} />
        <Route path="/auction/:id" element={<AppShell><AuctionDetailScreen /></AppShell>} />
      </Routes>
    </Router>
  );
}

export default App;
