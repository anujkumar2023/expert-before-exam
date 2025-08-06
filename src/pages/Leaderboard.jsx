// src/pages/Leaderboard.jsx
import React, { useEffect, useState } from 'react';
import { db } from '../services/firebase';
import { collection, getDocs } from 'firebase/firestore';

const Leaderboard = () => {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const scoresRef = collection(db, 'leaderboard');
        const snapshot = await getDocs(scoresRef);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        const sortedData = data.sort((a, b) => b.score - a.score);
        setScores(sortedData);
      } catch (error) {
        console.error("Error fetching leaderboard data:", error);
      }
    };

    fetchScores();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
      <h1 className="text-3xl font-bold mb-6">Leaderboard</h1>
      <div className="bg-white shadow rounded w-full max-w-2xl p-4">
        <table className="table-auto w-full">
          <thead>
            <tr className="bg-gray-200">
              <th className="px-4 py-2 text-left">Rank</th>
              <th className="px-4 py-2 text-left">User</th>
              <th className="px-4 py-2 text-left">Score</th>
            </tr>
          </thead>
          <tbody>
            {scores.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center py-4 text-gray-500">
                  No scores yet.
                </td>
              </tr>
            ) : (
              scores.map((entry, index) => (
                <tr key={entry.id} className="border-t">
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{entry.name || "Anonymous"}</td>
                  <td className="px-4 py-2">{entry.score}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;
