import React from "react";
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <section>
      <div className="bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold">GreenEd</h1>
        <p className="mt-2 text-gray-600">Learn • Act • Earn • Grow — Gamified environmental learning</p>
        <div className="mt-4 space-x-2">
          <Link to="/learn" className="px-4 py-2 bg-emerald-600 text-white rounded">Start Learning</Link>
          <Link to="/challenges" className="px-4 py-2 border rounded">Join Challenges</Link>
        </div>
      </div>
    </section>
  );
}