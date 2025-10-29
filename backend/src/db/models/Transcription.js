import mongoose from 'mongoose';
const Schema = new mongoose.Schema({
  filename: String,
  text: String,
  createdAt: { type: Date, default: Date.now },
});
export default mongoose.model('Transcription', Schema);
