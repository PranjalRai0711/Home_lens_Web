import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/img/logo1.png";

const Header = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");
  const manualLogin = localStorage.getItem("manualLogin") === "true";

  const logout = () => {
    localStorage.clear();
    window.location.href = "http://localhost:8080/logout";
  };

  const isIntroPage = location.pathname === "/";

  // 🔥 ROLE BASED LOGO REDIRECT
  const handleLogoClick = () => {

    if (!manualLogin) {
      navigate("/home");
      return;
    }

    if (role === "BROKER") {
      navigate("/seller-home");
    } else {
      navigate("/buyer-home");
    }
  };

  return (
    <header
      className="sticky top-0 z-50 
                 backdrop-blur-xl 
                 bg-gradient-to-r from-violet-300/60 via-pink-200/60 to-yellow-200/60 
                 border-b border-white/30 
                 shadow-md"
    >

      <div className="container mx-auto flex justify-between items-center py-4 px-6">

        {/* 🔥 Logo */}
        <img
          onClick={handleLogoClick}
          className="h-[60px] w-[100px] object-contain hover:scale-110 active:scale-95 transition cursor-pointer"
          src={Logo}
          alt="logo"
        />

        {!isIntroPage && (

          <div className="flex items-center gap-6 text-gray-800 font-medium">

            {manualLogin ? (

              <>
                {/* Wishlist only for USER */}
                {role === "USER" && (
                  <Link
                    className="hover:text-violet-800 transition"
                    to="/wishlist"
                  >
                    Wishlist
                  </Link>
                )}

                {/* Username */}
                <span className="bg-white/30 px-3 py-1 rounded-full text-sm backdrop-blur">
                  {username}
                </span>

                {/* Logout */}
                <button
                  onClick={logout}
                  className="bg-gradient-to-r from-violet-600 to-pink-500 
                             text-white px-4 py-2 rounded-lg 
                             hover:scale-105 transition shadow"
                >
                  Sign Out
                </button>
              </>

            ) : (

              <>
                <Link
                  className="hover:text-violet-800 transition"
                  to="/login"
                >
                  Log in
                </Link>

                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-violet-600 to-pink-500 
                             text-white px-4 py-2 rounded-lg 
                             hover:scale-105 transition shadow"
                >
                  Sign up
                </Link>
              </>

            )}

          </div>

        )}

      </div>

    </header>
  );
};

export default Header;