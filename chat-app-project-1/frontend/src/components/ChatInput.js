import React, { useState } from "react";

export default function ChatInput({ onSend }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Type your message…"
        className="flex-1 p-2 rounded border border-gray-300 dark:bg-gray-800 dark:text-gray-100"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-1 rounded font-semibold disabled:opacity-50"
        disabled={!input.trim()}
      >
        Send
      </button>
    </form>
  );
}