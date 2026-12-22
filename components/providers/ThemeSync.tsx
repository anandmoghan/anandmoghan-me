'use client';

import { useEffect, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useTheme } from '@anandmoghan/global-design/react';
import { useAuth } from '@/components/providers/AuthProvider';
import { getDb } from '@/lib/firebase/client';

// Keeps the theme choice in users/{uid}/prefs/p, so it follows the visitor to other devices.
export function ThemeSync() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  // The uid whose saved theme has been read; nothing is written before that.
  const [loadedUid, setLoadedUid] = useState<string | null>(null);
  const uid = user?.uid;

  useEffect(() => {
    if (!uid) return;
    let cancelled = false;
    getDoc(doc(getDb(), 'users', uid, 'prefs', 'p'))
      .then((snap) => {
        if (cancelled) return;
        const saved: unknown = snap.get('th');
        if (saved === 'light' || saved === 'dark' || saved === 'system') setTheme(saved);
        setLoadedUid(uid);
      })
      .catch((err) => console.error('Loading the theme preference failed', err));
    return () => {
      cancelled = true;
    };
  }, [uid, setTheme]);

  useEffect(() => {
    if (!uid || loadedUid !== uid) return;
    setDoc(doc(getDb(), 'users', uid, 'prefs', 'p'), { th: theme }, { merge: true }).catch((err) =>
      console.error('Saving the theme preference failed', err),
    );
  }, [theme, uid, loadedUid]);

  return null;
}
