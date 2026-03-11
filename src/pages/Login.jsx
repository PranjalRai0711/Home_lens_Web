import React from "react";

const Login = () => {

  const handleLogin = () => {
    window.location.href = "http://localhost:8080/oauth2/authorization/google";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 font-primary">

      <div className="bg-white shadow-xl rounded-lg p-10 w-[420px]">

        {/* Title */}
        <h2 className="text-3xl font-semibold text-center mb-6">
          <span className="text-violet-700">Login</span> to HomeLens
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-center mb-8">
          Access your account to manage properties and explore homes.
        </p>

        {/* Google Login */}
        <button
          onClick={handleLogin}
          className="w-full bg-violet-700 hover:bg-violet-800 text-white py-3 rounded-lg transition font-medium"
        >
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t"></div>
          <span className="mx-4 text-gray-400 text-sm">OR</span>
          <div className="flex-grow border-t"></div>
        </div>

        {/* Info */}
        <p className="text-center text-gray-500 text-sm">
          Only verified users can access property listings.
        </p>

      </div>

    </div>
  );
};

export default Login;