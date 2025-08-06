// src/pages/BuyPage.jsx
import React from 'react';

const BuyPage = ({ user }) => {
  return (
    <div className="text-center mt-20">
      <h2 className="text-2xl font-bold mb-4">Buy Premium Access</h2>
      <p className="mb-4">Only logged-in users can buy mock test packages.</p>
      <button className="bg-blue-600 text-white px-6 py-2 rounded">Proceed to Payment</button>
    </div>
  );
};

export default BuyPage;
