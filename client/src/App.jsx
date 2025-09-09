import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import Challenges from "./pages/Challenges";
import Dashboard from "./pages/Dashboard";
import Portfolio from "./pages/Portfolio";
import Internships from "./pages/Internships";
import Teacher from "./pages/Teacher";
import Nav from "./components/Nav";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="p-4 max-w-5xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/challenges" element={<Challenges />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/teacher" element={<Teacher />} />
        </Routes>
      </main>
    </div>
  );
}