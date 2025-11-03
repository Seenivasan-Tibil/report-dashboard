import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginImg from "../assets/login-img.png";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");
    }, 1000); // simulate network delay
  };

return (
  <div className="flex h-screen items-center justify-center bg-gray-50">
    {loading ? (
      <div className="flex flex-col items-center justify-center w-full h-full min-h-[360px]">
        <div className="w-14 h-14 border-4 border-brown-200 border-t-transparent border-solid rounded-full animate-spin mb-4"></div>
        <p className="text-[#8D6E53] font-medium text-lg">Signing in...</p>
      </div>
    ) : (
      <>
        <div className="md:w-1/2 flex items-center justify-center ">
          <img src={loginImg} alt="Login Visual" className="w-3/4 h-auto rounded-xl " />
        </div>
        <div>
          <div className="bg-white rounded-2xl login-container">
            <form onSubmit={handleLogin}>
              <label className="input-label">Email Address</label>
              <input type="text" className="w-full p-2 mb-[35px] input-style" placeholder="Enter your email" required />
              <label className="input-label">Password</label>
              <input type="password" className="w-full p-2 input-style mb-[35px]" placeholder="Enter your password" required />
              <p className="text-center mb-[35px] forgot-password">Forgot Password?</p>
              <button className="w-full sign-button py-2 rounded hover:bg-brown-700">Sign In</button>
            </form>
          </div>
        </div>
      </>
    )}
  </div>
);

};

export default Login;
