import Link from "next/link";
import React from "react";

const Homepage = () => {
  return (
    <section className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-gray-100 to-gray-300">
      <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
        <div className="text-lg text-gray-600 mb-2">
          Welcome to the Homepage
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Get Started</h3>
        <Link
          href="/login"
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Go to Login Page
        </Link>
      </div>
    </section>
  );
};

export default Homepage;
