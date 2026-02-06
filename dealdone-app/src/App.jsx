import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppShell from './components/AppShell';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import AuctionDetailScreen from './components/AuctionDetailScreen';

import GrocerySplashScreen from './components/grocery/GrocerySplashScreen';
import GroceryLayout from './components/grocery/GroceryLayout';
import Dashboard from './components/grocery/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Grocery App Routes (New) */}
        <Route path="/" element={<GrocerySplashScreen />} />
        <Route path="/grocery" element={<GroceryLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
        </Route>

        {/* Legacy Routes */}
        <Route path="/legacy/splash" element={<SplashScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/home" element={<AppShell><HomeScreen /></AppShell>} />
        <Route path="/auction/:id" element={<AppShell><AuctionDetailScreen /></AppShell>} />
      </Routes>
    </Router>
  );
}

export default App;
