// components/ErrorModal.jsx
import React from "react";

const ErrorModal = ({ message, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-red-600">🚫 Submission Failed</h2>
        <p className="mb-6 text-gray-700">{message}</p>
        <button
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ErrorModal;
