import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/img/logo1.png";

const Header = () => {

  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  const logout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("role");

    navigate("/");
    window.location.reload();
  };

  return (
    <header className="py-6 mb-12 border-b bg-white">

      <div className="container mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link to="/">
          <img className="h-[80px] w-[120px]" src={Logo} alt="" />
        </Link>

        <div className="flex items-center gap-6">

          {username ? (
            <>
              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="hover:text-violet-900 transition"
              >
                Wishlist
              </Link>

              {/* Username */}
              <span className="font-semibold text-gray-700">
                {username}
              </span>

              {/* Logout */}
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link
                className="hover:text-violet-900 transition"
                to="/login"
              >
                Log in
              </Link>

              {/* Signup */}
              <Link
                className="bg-violet-700 hover:bg-violet-800 text-white px-4 py-3 rounded-lg transition"
                to="/signup"
              >
                Sign up
              </Link>
            </>
          )}

        </div>

      </div>

    </header>
  );
};

export default Header;