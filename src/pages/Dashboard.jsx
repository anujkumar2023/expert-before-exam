// src/pages/Dashboard.jsx
import React from 'react';

const Dashboard = ({ user }) => {
  return (
    <div className="text-center mt-20">
      <h2 className="text-2xl font-bold">Welcome, {user.email}</h2>
      <p className="mt-2">Your Dashboard</p>
    </div>
  );
};

export default Dashboard;
