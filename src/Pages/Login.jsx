import React from "react";
import Footer from "./Footer";

const Login = () => {
  return ( <>
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="bg-white shadow-xl rounded-3xl p-10 w-full max-w-md">
        <h2 className="text-4xl font-bold text-center text-blue-600 mb-8">
          Login 🏠
        </h2>

        <form className="space-y-6">
          <div>
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
            Login
          </button>
        </form>

        <div className="flex justify-between mt-4 text-gray-500 text-sm">
          <a  className="hover:text-blue-600">
            Forgot Password?
          </a>
          <a  className="hover:text-blue-600">
            Sign Up
          </a>
        </div>
      </div>
    </div>

    <Footer/>

    </>
  );
};

export default Login;
