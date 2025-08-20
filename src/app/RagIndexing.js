"use client";
import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { FiUpload } from "react-icons/fi"; // file upload icon
function RagIndexing() {
  const [ragInput, setRagInput] = useState("");
  const [file, setFile] = useState(null);

  const handleRagSubmit = async () => {
    if (!ragInput.trim() && file === null) return;
    console.log("RAG Information submitted:", ragInput);
    const formData = new FormData();
    formData.append("ragInput", ragInput);
    if (file) {
      formData.append("file", file); // attach file
    }
    const response = await axios.post("/api/indexing", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    console.log("response  ");
    console.log(response);
    setRagInput("");
    setFile(null);
  };


  const handleFileChange=(e)=>{
    const file = e.target.files[0];
    if (file) {
      setFile(file);
      console.log("Selected file:", file);
      // you can also upload it to server here
    }
  }

  return (
    <div className="w-full">
      <div className=" flex flex-col items-center justify-center p-10 space-y-6">
        <h2 className="text-2xl font-bold text-white">
          Provide RAG Information
        </h2>
        <textarea
          value={ragInput}
          onChange={(e) => setRagInput(e.target.value)}
          placeholder="Enter your RAG information here..."
          rows={20}
          className="w-full h-[60vh]  custom-scrollbar resize-none overflow-y-auto bg-gray-800 text-white rounded-xl p-8 px-6 border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
        />

         {/* Animations */}
        <style jsx>{`
          .custom-scrollbar::-webkit-scrollbar {
            display: none; /* Chrome, Safari */
          }
          .custom-scrollbar {
            -ms-overflow-style: none; /* IE & Edge */
            scrollbar-width: none; /* Firefox */
          }
        `}</style>

        {/* File Upload */}
        <label className="flex items-center gap-2 cursor-pointer bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition">
          <FiUpload className="text-xl" />
          <span>Upload File</span>
          <input type="file" className="hidden" onChange={handleFileChange} />
        </label>
        {/* Show selected file */}
        {file && (
          <p className="text-sm text-gray-300">
            Selected file: <span className="font-semibold">{file.name}</span>
          </p>
        )}

        {/* Submit button */}
        <button
          onClick={handleRagSubmit}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full shadow-lg transition-transform transform hover:scale-105"
        >
          Submit RAG Info
        </button>
      </div>

      
    </div>
  );
}

export default RagIndexing;
