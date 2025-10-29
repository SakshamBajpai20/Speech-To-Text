import fs from "fs";
import dotenv from "dotenv";
import { createClient } from "@deepgram/sdk";

dotenv.config(); // ensure .env loads here too

export async function transcribeWithDeepgram(filePath) {
  try {
    if (!process.env.DEEPGRAM_API_KEY) {
      throw new Error("DEEPGRAM_API_KEY missing in .env");
    }

    // Create Deepgram client inside the function (after env is loaded)
    const deepgram = createClient(process.env.DEEPGRAM_API_KEY);

    const audioBuffer = fs.readFileSync(filePath);

    const { result, error } = await deepgram.listen.prerecorded.transcribeFile(
      audioBuffer,
      {
        model: "nova-2",
        smart_format: true,
        punctuate: true,
      }
    );

    if (error) {
      console.error("❌ Deepgram error:", error);
      throw new Error(error.message || "Deepgram transcription failed");
    }

    const transcript = result?.results?.channels?.[0]?.alternatives?.[0]?.transcript;
    console.log("✅ Deepgram transcript:", transcript?.slice(0, 100) || "(empty)");
    return transcript || "No transcription found.";
  } catch (err) {
    console.error("❌ Deepgram API failed:", err);
    throw new Error("Failed to transcribe audio with Deepgram");
  }
}



