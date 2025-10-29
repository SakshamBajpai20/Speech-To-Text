import React, { useState, useRef } from "react";
import axios from "axios";

export default function Recorder({ authToken }) {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const [transcription, setTranscription] = useState("");
  const mediaRecorderRef = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    audioChunks.current = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) audioChunks.current.push(event.data);
    };

    mediaRecorder.onstop = () => {
      const audioBlob = new Blob(audioChunks.current, { type: "audio/webm" });
      const audioUrl = URL.createObjectURL(audioBlob);
      setAudioURL(audioUrl);
    };

    mediaRecorder.start();
    mediaRecorderRef.current = mediaRecorder;
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  const sendToBackend = async () => {
    if (!audioChunks.current.length) return alert("No recording found!");
    const audioBlob = new Blob(audioChunks.current, { type: "audio/webm" });
    const formData = new FormData();
    formData.append("audio", audioBlob, "recording.webm");

    try {
      const { data } = await axios.post("http://localhost:4000/api/audio/upload", formData, {
        headers: {
          Authorization: `Bearer ${authToken}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setTranscription(data.transcription);
    } catch (error) {
      alert(error.response?.data?.error || "Upload failed");
    }
  };

  return (
    <div className="w-full flex flex-col items-center text-center space-y-6">
      {!recording ? (
        <button
          onClick={startRecording}
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-purple-500/40 transition-all duration-300"
        >
          🎙 Start Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-red-500/40 transition-all duration-300 animate-pulse"
        >
          ⏹ Stop Recording
        </button>
      )}

      {audioURL && (
        <div className="flex flex-col items-center gap-3 w-full">
          <audio src={audioURL} controls className="w-full rounded-lg shadow-md" />
          <button
            onClick={sendToBackend}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-green-400/30 transition-all duration-300"
          >
            🔊 Transcribe Recording
          </button>
        </div>
      )}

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
