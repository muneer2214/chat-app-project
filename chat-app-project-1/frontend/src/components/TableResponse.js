import React from "react";

export default function TableResponse({ data }) {
  if (!data || !Array.isArray(data) || data.length === 0) return null;
  const keys = Object.keys(data[0]);
  return (
    <table className="min-w-full mt-2 border border-gray-200 dark:border-gray-600 text-sm">
      <thead>
        <tr>
          {keys.map((k) => (
            <th key={k} className="border px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">{k}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} className="even:bg-gray-50 dark:even:bg-gray-800">
            {keys.map((k) => (
              <td key={k} className="border px-3 py-1 text-gray-800 dark:text-gray-100">{row[k]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}