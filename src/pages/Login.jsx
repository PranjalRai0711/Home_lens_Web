import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  useEffect(() => {

    fetch("http://localhost:8080/currentuserdetails", {
      credentials: "include"
    })
      .then(res => {

        if (res.status === 404) {

          // user authenticated via OAuth but not registered
          navigate("/signup", {
            state: { message: "Signup First" }
          });

          return null;
        }

        return res.json();

      })
      .then(user => {

        if (!user) return;

        // ✅ IMPORTANT FIX: mark manual login
        localStorage.setItem("manualLogin", "true");

        // store details for header
        localStorage.setItem("username", user.name);
        localStorage.setItem("role", user.role);

        // redirect based on role
        if (user.role === "BROKER") {
          navigate("/seller-home");
        } else {
          navigate("/buyer-home");
        }

      })
      .catch(err => {

        console.error("Login error:", err);
        navigate("/signup");

      });

  }, []);

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-200">

      <div className="bg-white shadow-xl rounded-lg p-10 text-center w-[420px]">

        <h2 className="text-3xl font-semibold mb-6">
          <span className="text-violet-700">Checking</span> Account
        </h2>

        <p className="text-gray-600">
          Please wait while we verify your account.
        </p>

      </div>

    </div>

  );

};

export default Login;