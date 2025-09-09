import React from "react";
export default function Dashboard() {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-3">My Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-white p-4 rounded shadow">Eco Points: 1420</div>
        <div className="bg-white p-4 rounded shadow">Badges: 3</div>
        <div className="bg-white p-4 rounded shadow">Verified Tasks: 12</div>
      </div>
    </section>
  );
}