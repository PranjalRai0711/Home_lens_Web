import React from "react";
import { Link } from "react-router-dom";

const SignupSuccess = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 font-primary">

      <div className="bg-white shadow-xl rounded-lg p-10 text-center w-[420px]">

        {/* Success Message */}
        <h2 className="text-3xl font-semibold mb-6 text-green-600">
          You have successfully registered
        </h2>

        {/* Home Link */}
        <p className="text-gray-600 mb-4">
          Click below to go to the home page
        </p>

        <Link
          to="/"
          className="inline-block bg-violet-700 hover:bg-violet-800 text-white px-6 py-3 rounded-lg transition"
        >
          Go to Home Page
        </Link>

      </div>

    </div>
  );
};

export default SignupSuccess;