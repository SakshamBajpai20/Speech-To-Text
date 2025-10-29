Backend README
==============

Steps to run:

1. Copy `.env.example` to `.env` and fill your keys.
2. Install dependencies:
   npm install
3. Start server:
   npm run start
   (or npm run dev if you have nodemon)

Notes:
- The example transcriber uses OpenAI's audio transcription endpoint (Whisper).
- If using Supabase, create a table `transcriptions` with columns: id (uuid), filename (text), text (text), created_at (timestamp).
