import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6">
      <h1 className="text-4xl font-bold mb-4">404 — Page not found</h1>
      <p className="text-gray-600 mb-6">The page you're looking for doesn't exist.</p>
      <div className="flex gap-3">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          Go back
        </button>
        <Link to="/" className="px-4 py-2 bg-[#FF6B6B] text-white rounded">
          Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;