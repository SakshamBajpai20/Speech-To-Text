import express from "express";
import multer from "multer";
import fs from "fs";
import { transcribeWithDeepgram } from "../services/transcribeDeepgram.js";
import { saveTranscription } from "../db/saveTranscription.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", authenticateToken, upload.single("audio"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, error: "No file uploaded" });
    const filePath = req.file.path;

    const text = await transcribeWithDeepgram(filePath);
    const record = await saveTranscription({
      filename: req.file.originalname,
      text,
      userId: req.user.id,
    });

    fs.unlinkSync(filePath);

    res.json({ success: true, transcription: text, record });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;

