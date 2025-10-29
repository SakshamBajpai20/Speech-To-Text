import React from "react";
import Recorder from "./Recorder";
import UploadForm from "./UploadForm";

export default function Dashboard({ authToken, onLogout }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 text-white flex flex-col items-center">
      
      {/* --- Navbar --- */}
      <header className="w-full bg-purple-900/30 backdrop-blur-md shadow-lg py-4 px-6 flex justify-between items-center border-b border-purple-500/30">
        <h1 className="text-2xl font-bold tracking-wide text-white">
          🎙 Speechify AI
        </h1>
        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg shadow-md font-semibold transition-all duration-300"
        >
          Logout
        </button>
      </header>

      {/* --- Main Section --- */}
      <main className="flex-1 w-full max-w-6xl px-6 py-10 flex flex-col items-center text-center space-y-10">
        <div>
          <h2 className="text-4xl font-bold mb-2">🎤 Speech-to-Text Dashboard</h2>
          <p className="text-purple-200 text-lg">
            Record or upload audio and let AI transcribe it with high accuracy.
          </p>
        </div>

        {/* --- Two Column Layout --- */}
        <div className="grid md:grid-cols-2 gap-10 w-full">
          
          {/* Recorder Card */}
          <div className="bg-white/10 rounded-2xl p-6 shadow-xl border border-purple-400/30 backdrop-blur-lg">
            <h3 className="text-2xl font-semibold mb-4 text-purple-100">🎙 Live Voice Recorder</h3>
            <Recorder authToken={authToken} />
          </div>

          {/* Upload Card */}
          <div className="bg-white/10 rounded-2xl p-6 shadow-xl border border-purple-400/30 backdrop-blur-lg">
            <h3 className="text-2xl font-semibold mb-4 text-purple-100">📁 Upload Audio File</h3>
            <UploadForm authToken={authToken} />
          </div>
        </div>
      </main>

      {/* --- Footer --- */}
      <footer className="py-4 text-sm text-purple-300 border-t border-purple-500/30 w-full text-center">
        © 2025 <span className="font-semibold">Speechify AI</span>. All rights reserved.
      </footer>
    </div>
  );
}
