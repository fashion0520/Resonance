import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import MoodDiary from './pages/MoodDiary';
import StudyMatch from './pages/StudyMatch';
import ChatWindow from './pages/ChatWindow';
import Profile from './pages/Profile';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mood-diary" element={<MoodDiary />} />
          <Route path="/study-match" element={<StudyMatch />} />
          <Route path="/chat/:userId" element={<ChatWindow />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
