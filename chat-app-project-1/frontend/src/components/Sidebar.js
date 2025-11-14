import React, { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const sessions = ["Session 1", "Session 2"]; // Example sessions

  return (
    <aside className={`bg-gray-200 dark:bg-gray-800 transition-all ${open ? "w-48" : "w-12"} h-full`}>
      <div className="flex flex-col items-center p-2">
        <button
          onClick={() => setOpen((o) => !o)}
          className="mb-3 text-2xl text-gray-700 dark:text-gray-100"
          title={open ? "Collapse" : "Expand"}
        >≡</button>
        {open &&
          <div>
            <h2 className="font-semibold text-gray-600 dark:text-gray-300 mb-2">Sessions</h2>
            <ul>
              {sessions.map((s, i) => <li key={i} className="py-1">{s}</li>)}
            </ul>
          </div>}
      </div>
    </aside>
  );
}