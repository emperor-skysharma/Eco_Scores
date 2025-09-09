import React, { useEffect, useState } from "react";
import axios from "axios";
export default function Learn() {
  const [modules, setModules] = useState([]);
  useEffect(() => {
    axios.get("/modules").then(r => setModules(r.data)).catch(() => {});
  }, []);
  return (
    <section>
      <h2 className="text-xl font-semibold mb-3">Learning Hub</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {modules.map(m => (
          <div key={m.id} className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">{m.grade}</div>
            <div className="font-semibold">{m.title}</div>
            <div className="mt-2 text-sm text-gray-600">{m.content}</div>
          </div>
        ))}
      </div>
    </section>
  );
}