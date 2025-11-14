import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ThemeToggle from "./components/ThemeToggle";
import ChatInput from "./components/ChatInput";
import TableResponse from "./components/TableResponse";
import AnswerFeedback from "./components/AnswerFeedback";

function App() {
  const [messages, setMessages] = useState([
    { sender: "bot", type: "text", data: "Welcome! How can I help you?" }
  ]);
  const [lastTable, setLastTable] = useState(null);

  const sendMessage = async (msg) => {
    setMessages((prev) => [...prev, { sender: "user", type: "text", data: msg }]);
    // Call backend API
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg }),
    });
    const { reply } = await res.json();
    if (reply.type === "table") setLastTable(reply.data);
    else setLastTable(null);
    setMessages((prev) => [...prev, { sender: "bot", ...reply }]);
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-xl font-bold text-gray-700 dark:text-gray-200">Chat MockGPT</h1>
          <ThemeToggle />
        </div>
        <div className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-3">
            {messages.map((msg, idx) => (
              <div key={idx} className={`max-w-xl ${msg.sender === "bot" ? "ml-0" : "ml-auto"} `}>
                {msg.type === "text" && (
                  <div className={`rounded p-2 ${msg.sender === "bot" ?
                    "bg-green-100 dark:bg-green-900 text-gray-700 dark:text-gray-100" :
                    "bg-blue-200 dark:bg-blue-800 text-gray-800 dark:text-gray-100"}`}>
                    {msg.data}
                  </div>
                )}
                {msg.type === "table" && <TableResponse data={msg.data} />}
              </div>
            ))}
          </div>
        </div>
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <ChatInput onSend={sendMessage} />
          <div className="mt-3 float-right">
            <AnswerFeedback />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;