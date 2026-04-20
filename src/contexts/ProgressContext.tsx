import React, { createContext, useContext, useEffect, useState } from 'react';
import { collection, doc, onSnapshot, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from './AuthContext';

export interface ProgressItem {
  itemId: string;
  category: string;
  subCategory?: string;
  title: string;
  completedAt: number;
}

interface ProgressContextType {
  progress: Record<string, ProgressItem>;
  difficulties: Record<string, string>;
  loadingProgress: boolean;
  toggleItem: (itemId: string, category: string, title: string, subCategory?: string) => Promise<void>;
  updateDifficulty: (itemId: string, diff: string) => Promise<void>;
  getProgressByDate: () => { date: string; count: number }[];
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [progress, setProgress] = useState<Record<string, ProgressItem>>({});
  const [difficulties, setDifficulties] = useState<Record<string, string>>({});
  const [loadingProgress, setLoadingProgress] = useState(true);

  useEffect(() => {
    if (!user) {
      setProgress({});
      setDifficulties({});
      setLoadingProgress(false);
      return;
    }

    setLoadingProgress(true);
    const progressRef = collection(db, 'users', user.uid, 'progress');
    const unsubscribeProgress = onSnapshot(progressRef, (snapshot) => {
      const data: Record<string, ProgressItem> = {};
      snapshot.forEach((doc) => {
        data[doc.id] = doc.data() as ProgressItem;
      });
      setProgress(data);
    }, (error) => {
      console.error("Progress fetch error:", error);
    });

    const diffRef = doc(db, 'users', user.uid, 'settings', 'difficulties');
    const unsubscribeDiff = onSnapshot(diffRef, (doc) => {
      if (doc.exists()) {
        setDifficulties(doc.data() || {});
      } else {
        setDifficulties({});
      }
      setLoadingProgress(false);
    }, (error) => {
      console.error("Difficulties fetch error:", error);
      setLoadingProgress(false);
    });

    return () => {
      unsubscribeProgress();
      unsubscribeDiff();
    };
  }, [user]);

  const updateDifficulty = async (itemId: string, diff: string) => {
    if (!user) return;
    const diffRef = doc(db, 'users', user.uid, 'settings', 'difficulties');
    await setDoc(diffRef, { [itemId]: diff }, { merge: true });
  };

  const toggleItem = async (itemId: string, category: string, title: string, subCategory?: string) => {
    if (!user) return;
    const progressRef = doc(db, 'users', user.uid, 'progress', itemId);
    
    if (progress[itemId]) {
      // Uncheck it
      await deleteDoc(progressRef);
    } else {
      // Check it
      const newData: ProgressItem = {
        itemId,
        category,
        title,
        completedAt: Date.now()
      };
      if (subCategory) newData.subCategory = subCategory;
      await setDoc(progressRef, newData);
    }
  };

  const getProgressByDate = () => {
    const counts: Record<string, number> = {};
    Object.values(progress).forEach((item: any) => {
      // format date as YYYY-MM-DD
      const date = new Date(item.completedAt).toISOString().split('T')[0];
      counts[date] = (counts[date] || 0) + 1;
    });
    return Object.keys(counts).map(date => ({ date, count: counts[date] }));
  };

  return (
    <ProgressContext.Provider value={{ progress, difficulties, loadingProgress, toggleItem, updateDifficulty, getProgressByDate }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
