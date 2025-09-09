import React, { useEffect, useState } from "react";
import axios from "axios";
export default function Challenges() {
  const [challenges, setChallenges] = useState([]);
  useEffect(() => {
    axios.get("/challenges").then(r => setChallenges(r.data)).catch(() => {});
  }, []);
  return (
    <section>
      <h2 className="text-xl font-semibold mb-3">Challenges</h2>
      <div className="grid gap-3">
        {challenges.map(c => (
          <div key={c.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-500">{c.points} pts</div>
              <div className="font-semibold">{c.title}</div>
              <div className="text-sm text-gray-600">{c.description}</div>
            </div>
            <button className="px-3 py-1 bg-emerald-600 text-white rounded">Join</button>
          </div>
        ))}
      </div>
    </section>
  );
}