import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Dashboard } from './pages/Dashboard';
import { VideoCreator } from './pages/VideoCreator';
import { Marketplace } from './pages/Marketplace';
import { Collaborate } from './pages/Collaborate';
import { Profile } from './pages/Profile';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark-bg text-dark-text">
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<VideoCreator />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/collaborate" element={<Collaborate />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </AppShell>
      </div>
    </Router>
  );
}

export default App;