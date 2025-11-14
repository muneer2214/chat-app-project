import React, { useState } from "react";

export default function AnswerFeedback() {
  const [feedback, setFeedback] = useState(null);

  return (
    <div className="flex gap-3 items-center">
      <button
        onClick={() => setFeedback("like")}
        className={`px-2 py-1 rounded text-lg ${feedback === "like"
          ? "bg-green-500 text-white" : "bg-gray-300 dark:bg-gray-700 text-gray-700 dark:text-gray-200"}`}
      >👍</button>
      <button
        onClick={() => setFeedback("dislike")}
        className={`px-2 py-1 rounded text-lg ${feedback === "dislike"
          ? "bg-red-500 text-white" : "bg-gray-300 dark:bg-gray-700 text-gray-700 dark:text-gray-200"}`}
      >👎</button>
    </div>
  );
}