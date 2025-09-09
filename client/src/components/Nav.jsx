import React from "react";
import { Link } from "react-router-dom";
export default function Nav() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-5xl mx-auto p-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg">GreenEd</Link>
        <div className="space-x-3">
          <Link to="/learn" className="text-sm">Learn</Link>
          <Link to="/challenges" className="text-sm">Challenges</Link>
          <Link to="/dashboard" className="text-sm">Dashboard</Link>
        </div>
      </div>
    </nav>
  );
}