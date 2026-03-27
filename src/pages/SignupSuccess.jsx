import React from "react";
import { Link } from "react-router-dom";

const SignupSuccess = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">

      <div className="bg-white shadow-xl rounded-lg p-10 text-center w-[420px]">

        <h2 className="text-3xl font-semibold mb-6 text-green-600">
          Registration Successful
        </h2>

        <p className="text-gray-600 mb-6">
          Your account is ready. Start exploring properties now.
        </p>

        <Link
          to="/home"
          className="inline-block bg-violet-700 hover:bg-violet-800 text-white px-6 py-3 rounded-lg transition"
        >
          Go to Home Page
        </Link>

      </div>

    </div>
  );
};

export default SignupSuccess;