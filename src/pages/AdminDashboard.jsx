// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import { db } from '../services/firebase';
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from 'firebase/firestore';

const AdminDashboard = () => {
  const [tests, setTests] = useState([]);

  const fetchTests = async () => {
    const snapshot = await getDocs(collection(db, 'tests'));
    const testList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setTests(testList);
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'tests', id));
    fetchTests(); // Refresh
  };

  const toggleAvailability = async (id, currentStatus) => {
    const testRef = doc(db, 'tests', id);
    await updateDoc(testRef, {
      available: !currentStatus,
    });
    fetchTests(); // Refresh
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard - Manage Tests</h1>
      <div className="grid gap-4">
        {tests.map((test) => (
          <div
            key={test.id}
            className="bg-white shadow p-4 rounded flex justify-between items-center"
          >
            <div>
              <h2 className="text-xl font-semibold">{test.title}</h2>
              <p>{test.description}</p>
              <p>Status: {test.available ? 'Available' : 'Unavailable'}</p>
            </div>
            <div className="space-x-2">
              <button
                className="bg-yellow-500 text-white px-3 py-1 rounded"
                onClick={() => toggleAvailability(test.id, test.available)}
              >
                {test.available ? 'Disable' : 'Enable'}
              </button>
              <button
                className="bg-red-600 text-white px-3 py-1 rounded"
                onClick={() => handleDelete(test.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
