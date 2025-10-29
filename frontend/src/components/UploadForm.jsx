import React, { useState } from "react";
import axios from "axios";

export default function UploadForm({ authToken }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [transcription, setTranscription] = useState("");

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return alert("Please select an audio file first!");
    setLoading(true);
    setTranscription("");

    const formData = new FormData();
    formData.append("audio", file);

    try {
      const { data } = await axios.post("http://localhost:4000/api/audio/upload", formData, {
        headers: {
          Authorization: `Bearer ${authToken}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setTranscription(data.transcription);
    } catch (err) {
      alert(err.response?.data?.error || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center text-center space-y-6">
      <label className="block w-full">
        <input
          type="file"
          accept="audio/*"
          onChange={handleFileChange}
          className="block w-full text-sm text-purple-200 bg-white/10 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-purple-700 file:text-white hover:file:bg-purple-800 cursor-pointer"
        />
      </label>

      <button
        onClick={handleUpload}
        disabled={loading}
        className={`px-8 py-3 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 ${
          loading
            ? "bg-purple-400 cursor-not-allowed"
            : "bg-purple-600 hover:bg-purple-700 hover:shadow-purple-500/40"
        }`}
      >
        {loading ? "⏳ Uploading..." : "🚀 Upload & Transcribe"}
      </button>

      {transcription && (
        <div className="mt-4 bg-purple-50/10 border border-purple-400/30 rounded-2xl p-4 text-left w-full backdrop-blur-md">
          <h3 className="text-purple-200 font-semibold mb-2">📝 Transcription:</h3>
          <p className="text-purple-100 leading-relaxed whitespace-pre-wrap">
            {transcription}
          </p>
        </div>
      )}
    </div>
  );
}

