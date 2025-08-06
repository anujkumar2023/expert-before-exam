// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user, loginWithGoogle, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50">
      <h1 className="text-4xl font-bold mb-4">Welcome to Expert Before Exam</h1>

      {user ? (
        <>
          <p className="mb-4 text-lg">Hello, {user.displayName || user.email}</p>
          <div className="space-x-4">
            <Link to="/dashboard" className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
              Go to Dashboard
            </Link>
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </>
      ) : (
        <button
          onClick={loginWithGoogle}
          className="px-6 py-3 bg-blue-600 text-white text-lg rounded hover:bg-blue-700"
        >
          Login with Google
        </button>
      )}
    </div>
  );
};

export default Home;
