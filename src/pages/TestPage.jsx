// src/pages/TestPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const sampleQuestions = [
  {
    id: 1,
    question: "What is the capital of India?",
    options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
    answer: "Delhi",
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars",
  },
  {
    id: 3,
    question: "Who wrote the Ramayana?",
    options: ["Valmiki", "Tulsidas", "Kalidas", "Ved Vyasa"],
    answer: "Valmiki",
  },
];

const TestPage = () => {
  const { testId } = useParams();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleOptionClick = (option) => {
    setSelected((prev) => ({
      ...prev,
      [current]: option,
    }));
  };

  const handleNext = () => {
    if (current < sampleQuestions.length - 1) {
      setCurrent(current + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    let tempScore = 0;
    sampleQuestions.forEach((q, index) => {
      if (selected[index] === q.answer) {
        tempScore += 1;
      }
    });
    setScore(tempScore);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded shadow-md text-center">
          <h1 className="text-2xl font-bold mb-4">Test Completed!</h1>
          <p className="text-lg">Your Score: {score} / {sampleQuestions.length}</p>
        </div>
      </div>
    );
  }

  const currentQ = sampleQuestions[current];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md max-w-xl w-full">
        <h2 className="text-xl font-semibold mb-4">
          Question {current + 1} of {sampleQuestions.length}
        </h2>
        <p className="mb-4">{currentQ.question}</p>
        <div className="space-y-2 mb-4">
          {currentQ.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionClick(option)}
              className={`block w-full text-left px-4 py-2 rounded border ${
                selected[current] === option
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <button
          onClick={handleNext}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          {current < sampleQuestions.length - 1 ? 'Next' : 'Submit'}
        </button>
      </div>
    </div>
  );
};

export default TestPage;
