import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserProgress } from '../utils/supabase';
import { 
  saveProgressToDB, 
  getProgressFromDB, 
  getSavedCredentials,
  getSupabaseClient
} from '../utils/supabase';

interface SupabaseCredentials {
  url: string;
  key: string;
}

interface ProgressContextType {
  username: string;
  isLoggedIn: boolean;
  progress: UserProgress;
  isLoading: boolean;
  dbCredentials: SupabaseCredentials;
  isDbConnected: boolean;
  login: (username: string) => Promise<void>;
  logout: () => void;
  markChapterComplete: (chapterId: string) => Promise<void>;
  submitQuizScore: (quizId: string, scorePercent: number) => Promise<void>;
  markLabComplete: (labId: string) => Promise<void>;
  setExamResult: (scorePercent: number, passed: boolean) => Promise<void>;
  saveDBCredentials: (url: string, key: string) => Promise<boolean>;
  syncProgress: () => Promise<void>;
}

const defaultProgress: UserProgress = {
  completedChapters: [],
  passedQuizzes: [],
  passedLabs: [],
  quizScores: {},
  examPassed: false,
  examScore: null,
  certificateCode: null,
  updatedAt: new Date().toISOString()
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress must be used within a ProgressProvider');
  return context;
};

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [username, setUsername] = useState<string>('');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [dbCredentials, setDbCredentials] = useState<SupabaseCredentials>({ url: '', key: '' });
  const [isDbConnected, setIsDbConnected] = useState<boolean>(false);

  // Load username and credentials on startup
  useEffect(() => {
    const savedUser = localStorage.getItem('vamaster_username');
    const creds = getSavedCredentials();
    setDbCredentials(creds);
    
    // Check if client connects
    if (creds.url && creds.key) {
      const client = getSupabaseClient();
      setIsDbConnected(!!client);
    }

    if (savedUser) {
      setUsername(savedUser);
      setIsLoggedIn(true);
      loadUserProgress(savedUser);
    }
  }, []);

  const loadUserProgress = async (user: string) => {
    setIsLoading(true);
    const data = await getProgressFromDB(user);
    if (data) {
      setProgress(data);
    } else {
      setProgress({
        ...defaultProgress,
        updatedAt: new Date().toISOString()
      });
    }
    setIsLoading(false);
  };

  const login = async (user: string) => {
    const cleanUser = user.trim();
    if (!cleanUser) return;
    localStorage.setItem('vamaster_username', cleanUser);
    setUsername(cleanUser);
    setIsLoggedIn(true);
    await loadUserProgress(cleanUser);
  };

  const logout = () => {
    localStorage.removeItem('vamaster_username');
    setUsername('');
    setIsLoggedIn(false);
    setProgress(defaultProgress);
  };

  const syncProgress = async () => {
    if (!username) return;
    const updated = {
      ...progress,
      updatedAt: new Date().toISOString()
    };
    setProgress(updated);
    await saveProgressToDB(username, updated);
  };

  const markChapterComplete = async (chapterId: string) => {
    if (progress.completedChapters.includes(chapterId)) return;
    
    const updated = {
      ...progress,
      completedChapters: [...progress.completedChapters, chapterId],
      updatedAt: new Date().toISOString()
    };
    
    setProgress(updated);
    if (username) {
      await saveProgressToDB(username, updated);
    }
  };

  const submitQuizScore = async (quizId: string, scorePercent: number) => {
    const passed = scorePercent >= 80;
    const currentPassedList = progress.passedQuizzes;
    const updatedPassed = passed && !currentPassedList.includes(quizId)
      ? [...currentPassedList, quizId]
      : currentPassedList;
      
    const updated = {
      ...progress,
      passedQuizzes: updatedPassed,
      quizScores: {
        ...progress.quizScores,
        [quizId]: Math.max(progress.quizScores[quizId] || 0, scorePercent)
      },
      updatedAt: new Date().toISOString()
    };

    setProgress(updated);
    if (username) {
      await saveProgressToDB(username, updated);
    }
  };

  const markLabComplete = async (labId: string) => {
    if (progress.passedLabs.includes(labId)) return;

    const updated = {
      ...progress,
      passedLabs: [...progress.passedLabs, labId],
      updatedAt: new Date().toISOString()
    };

    setProgress(updated);
    if (username) {
      await saveProgressToDB(username, updated);
    }
  };

  const setExamResult = async (scorePercent: number, passed: boolean) => {
    let certCode = progress.certificateCode;
    if (passed && !certCode) {
      certCode = `VA-${Math.floor(100000 + Math.random() * 900000)}`;
    }

    const updated = {
      ...progress,
      examPassed: passed,
      examScore: scorePercent,
      certificateCode: certCode,
      updatedAt: new Date().toISOString()
    };

    setProgress(updated);
    if (username) {
      await saveProgressToDB(username, updated);
    }
  };

  const saveDBCredentials = async (url: string, key: string) => {
    const creds = { url: url.trim(), key: key.trim() };
    localStorage.setItem('vamaster_supabase_credentials', JSON.stringify(creds));
    setDbCredentials(creds);

    if (creds.url && creds.key) {
      try {
        const client = getSupabaseClient();
        if (client) {
          setIsDbConnected(true);
          // Sync existing progress to new DB
          if (username) {
            await saveProgressToDB(username, progress);
          }
          return true;
        }
      } catch (e) {
        console.error(e);
      }
    }
    
    setIsDbConnected(false);
    return false;
  };

  return (
    <ProgressContext.Provider value={{
      username,
      isLoggedIn,
      progress,
      isLoading,
      dbCredentials,
      isDbConnected,
      login,
      logout,
      markChapterComplete,
      submitQuizScore,
      markLabComplete,
      setExamResult,
      saveDBCredentials,
      syncProgress
    }}>
      {children}
    </ProgressContext.Provider>
  );
};
