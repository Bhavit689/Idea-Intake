// components/SuccessModal.jsx
import React from "react";

const SuccessModal = ({ message, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-green-600">🎉 Congratulations!</h2>
        <p className="mb-6">{message}</p>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          onClick={onClose}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
