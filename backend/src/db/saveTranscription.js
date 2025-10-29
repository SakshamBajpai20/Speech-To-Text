import Transcription from './models/Transcription.js';
import { createClient } from '@supabase/supabase-js';

const useDb = process.env.USE_DB || 'mongo';

// Supabase client (server-side)
const supabase = (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
  ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
  : null;

export async function saveTranscription({ filename, text }) {
  if (useDb === 'supabase') {
    if (!supabase) throw new Error('Supabase not configured in env');
    const { data, error } = await supabase
      .from('transcriptions')
      .insert([{ filename, text }])
      .select()
      .single();
    if (error) throw error;
    return data;
  } else {
    const doc = new Transcription({ filename, text });
    return await doc.save();
  }
}
