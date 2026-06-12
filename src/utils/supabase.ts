import { createClient } from '@supabase/supabase-js';

// Get credentials from env variables
const envUrl = import.meta.env.VITE_SUPABASE_URL || '';
const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Helper to get credentials from local storage (user-supplied runtime settings)
export function getSavedCredentials() {
  try {
    const saved = localStorage.getItem('vamaster_supabase_credentials');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.url && parsed.key) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse saved credentials', e);
  }
  return { url: envUrl, key: envKey };
}

// Function to initialize or re-initialize the client
export function getSupabaseClient() {
  const { url, key } = getSavedCredentials();
  
  if (url && key) {
    try {
      // Basic check for valid URLs
      new URL(url);
      return createClient(url, key);
    } catch (e) {
      console.warn('Invalid Supabase URL config:', url);
    }
  }
  return null;
}

export interface UserProgress {
  completedChapters: string[]; // list of chapter IDs e.g. "m1_c1", "m2_c3"
  passedQuizzes: string[]; // list of quiz IDs e.g. "m1", "m2"
  passedLabs: string[]; // list of lab IDs e.g. "m1", "m2"
  quizScores: Record<string, number>; // quiz ID -> percentage score
  examPassed: boolean;
  examScore: number | null;
  certificateCode: string | null;
  updatedAt: string;
}

// Save progress helper
export async function saveProgressToDB(username: string, progress: UserProgress): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) {
    // Save locally
    localStorage.setItem(`vamaster_progress_${username}`, JSON.stringify(progress));
    return false;
  }

  try {
    const { error } = await client
      .from('va_academy_progress')
      .upsert({
        username: username.toLowerCase().trim(),
        progress: progress,
        updated_at: new Date().toISOString()
      }, { onConflict: 'username' });

    if (error) {
      console.error('Database error saving progress:', error);
      // Fallback to local storage
      localStorage.setItem(`vamaster_progress_${username}`, JSON.stringify(progress));
      return false;
    }
    return true;
  } catch (err) {
    console.error('Network error saving progress to Supabase:', err);
    localStorage.setItem(`vamaster_progress_${username}`, JSON.stringify(progress));
    return false;
  }
}

// Fetch progress helper
export async function getProgressFromDB(username: string): Promise<UserProgress | null> {
  const client = getSupabaseClient();
  const localData = localStorage.getItem(`vamaster_progress_${username}`);
  const parsedLocal = localData ? JSON.parse(localData) as UserProgress : null;

  if (!client) {
    return parsedLocal;
  }

  try {
    const { data, error } = await client
      .from('va_academy_progress')
      .select('progress')
      .eq('username', username.toLowerCase().trim())
      .single();

    if (error || !data) {
      // Return local data if we can't find it in the DB
      return parsedLocal;
    }

    const dbProgress = data.progress as UserProgress;
    
    // Merge local and DB progress, taking the most recent one
    if (parsedLocal && parsedLocal.updatedAt) {
      const localTime = new Date(parsedLocal.updatedAt).getTime();
      const dbTime = new Date(dbProgress.updatedAt || 0).getTime();
      if (localTime > dbTime) {
        // Sync local to DB
        await saveProgressToDB(username, parsedLocal);
        return parsedLocal;
      }
    }
    
    return dbProgress;
  } catch (err) {
    console.error('Network error fetching progress from Supabase:', err);
    return parsedLocal;
  }
}
