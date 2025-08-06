// src/pages/LandingPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = ({ user }) => {
  return (
    <div className="text-center mt-20">
      <h1 className="text-3xl font-bold">Welcome to Expert Before Exam</h1>
      <p className="mt-4">Practice JEE & NEET mock tests online!</p>

      <div className="mt-8 space-x-4">
        <Link to="/buy" className="bg-blue-500 text-white px-4 py-2 rounded">Buy Premium</Link>
        {!user && (
          <Link to="/login" className="bg-green-500 text-white px-4 py-2 rounded">Login</Link>
        )}
        {user && (
          <Link to="/dashboard" className="bg-purple-500 text-white px-4 py-2 rounded">Dashboard</Link>
        )}
      </div>
    </div>
  );
};

export default LandingPage;
