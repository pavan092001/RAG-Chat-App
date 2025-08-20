"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiUpload } from "react-icons/fi"; // file upload icon
import RagIndexing from "./RagIndexing";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = () => {
    if (!input.trim()) return;
    const updatedMessages = [...messages, { role: "user", content: input }];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    sendMessage(updatedMessages);
  };

  const sendMessage = async (updatedMessages) => {
    const response = await axios.post(
      "/api/chat",
      { body: updatedMessages, name: "Hitesh" },
      { headers: { "Content-Type": "application/json" } }
    );

    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: response.data.response },
    ]);
    setLoading(false);
  };

  return (
    <div className="min-h-screen h-full overflow-y-hidden w-full bg-gradient-to-tr from-blue-400 via-purple-500 to-pink-500 flex  justify-center">
      {/* Left side - RAG input + file upload */}
      <div className="w-1/2">
        {" "}
        <RagIndexing />
      </div>

      {/* Chat Window */}
      <div className="w-1/3 h-[90vh] flex flex-col bg-gray-900 rounded-3xl shadow-2xl overflow-y-auto border-2 border-gray-700 m-10 mb-2">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-400 to-green-600 h-20 flex items-center px-6 shadow-lg">
          <img
            src="https://avatars.githubusercontent.com/u/11613311?v=4"
            alt="Hitesh Choudhry"
            width={65}
            height={65}
            className="rounded-full object-cover border-4 border-white shadow-md"
          />
          <span className="ml-4 text-xl font-bold text-gray-900 drop-shadow-lg">
            Hitesh
          </span>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 h-3/4 overflow-y-auto p-6 flex flex-col custom-scrollbar">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`max-w-sm px-5 py-3 mb-5 rounded-2xl shadow-lg transition-all duration-300 break-words ${
                msg.role === "user"
                  ? "self-end bg-gradient-to-r from-blue-600 to-blue-500 text-white animate-slideInRight"
                  : "self-start bg-gray-800 text-gray-200 animate-slideInLeft"
              }`}
            >
              {msg.content}
            </div>
          ))}
          {loading && (
            <div className="self-start max-w-sm px-5 py-3 rounded-2xl shadow-lg bg-gray-700 text-gray-200 animate-pulse">
              Typing...
            </div>
          )}
        </div>

        {/* Input Box */}
        <div className="p-4 border-t border-gray-800 flex gap-3 bg-gray-850">
          <div className="flex-1 flex items-center bg-gray-800 rounded-full px-4 py-2 border border-gray-700 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault(); // stop new line
                  handleSend();
                }
              }}
              placeholder="Type your message..."
              className="flex-1 bg-transparent text-white outline-none placeholder-gray-400"
            />
            <button
              onClick={handleSend}
              className="text-blue-400 hover:text-blue-300 text-2xl transition-transform transform hover:scale-110"
            >
              ➤
            </button>
          </div>
        </div>

        {/* Animations */}
        <style jsx>{`
          .custom-scrollbar::-webkit-scrollbar {
            display: none; /* Chrome, Safari */
          }
          .custom-scrollbar {
            -ms-overflow-style: none; /* IE & Edge */
            scrollbar-width: none; /* Firefox */
          }

          @keyframes slideInRight {
            0% {
              opacity: 0;
              transform: translateX(20px);
            }
            100% {
              opacity: 1;
              transform: translateX(0);
            }
          }
          @keyframes slideInLeft {
            0% {
              opacity: 0;
              transform: translateX(-20px);
            }
            100% {
              opacity: 1;
              transform: translateX(0);
            }
          }
          .animate-slideInRight {
            animation: slideInRight 0.4s ease forwards;
          }
          .animate-slideInLeft {
            animation: slideInLeft 0.4s ease forwards;
          }
        `}</style>
      </div>
    </div>
  );
}
