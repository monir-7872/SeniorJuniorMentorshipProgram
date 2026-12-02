'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  Department,
  AcademicYear,
} from '@/types';
import { DEMO_ACCOUNTS, DEMO_USERS_LIST } from '@/lib/demoUsers';
import { auth, db } from '@/lib/firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { seedInitialFirestoreDataIfEmpty, cleanFirestoreData } from '@/lib/firestoreService';

export const DEMO_CREDENTIALS = DEMO_ACCOUNTS;

export interface SignUpData {
  email: string;
  password: string;
  name: string;
  phone?: string;
  role: UserRole;
  department: Department;
  year: AcademicYear;
  bio?: string;
  headline?: string;
  skills?: string[];
  companyOrLab?: string;
}

interface AuthContextType {
  currentUser: User;
  allPersonas: User[];
  isLoggedIn: boolean;
  onboardingComplete: boolean;
  isLoadingAuth: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  signUp: (data: SignUpData) => Promise<boolean>;
  loginWithPersona: (user: User) => Promise<void>;
  switchPersona: (userId: string) => Promise<void>;
  updateRole: (role: UserRole) => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
  completeOnboarding: (data: {
    role: UserRole;
    department: Department;
    year: AcademicYear;
    bio: string;
    skills: string[];
    headline: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User>(() => {
    if (typeof window !== 'undefined') {
      try {
        const cached = localStorage.getItem('mentorlink_active_persona');
        if (cached) return JSON.parse(cached);
      } catch {}
    }
    return DEMO_USERS_LIST[10]; // Default: Alex Chen (Junior)
  });
  const [allPersonas] = useState<User[]>(DEMO_USERS_LIST);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        return Boolean(localStorage.getItem('mentorlink_active_persona'));
      } catch {}
    }
    return false;
  });
  const [onboardingComplete, setOnboardingComplete] = useState<boolean>(true);
  const [isLoadingAuth, setIsLoadingAuth] = useState<boolean>(true);

  // Auto seed initial data once on mount
  useEffect(() => {
    seedInitialFirestoreDataIfEmpty().catch(console.warn);
  }, []);

  // Track active online presence on tab unload
  useEffect(() => {
    const handleUnload = () => {
      if (auth.currentUser) {
        updateDoc(doc(db, 'users', auth.currentUser.uid), {
          isOnline: false,
          lastSeen: new Date().toISOString(),
        }).catch(() => {});
      }
    };
    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, []);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser: FirebaseUser | null) => {
      if (fbUser) {
        try {
          // Check if profile exists in Firestore
          const userDocRef = doc(db, 'users', fbUser.uid);
          const snap = await getDoc(userDocRef);

          if (snap.exists()) {
            const userData = snap.data() as User;
            const activeUser = { ...userData, isOnline: true };
            setCurrentUser(activeUser);
            updateDoc(userDocRef, { isOnline: true, lastSeen: new Date().toISOString() }).catch(() => {});
            try {
              localStorage.setItem('mentorlink_active_persona', JSON.stringify(activeUser));
            } catch {}
          } else {
            // Find if matching demo user by email
            const matchedDemo = DEMO_USERS_LIST.find(
              (u) => u.email.toLowerCase() === (fbUser.email || '').toLowerCase()
            );

            const newUser: User = matchedDemo
              ? { ...matchedDemo, id: fbUser.uid, isOnline: true }
              : {
                  id: fbUser.uid,
                  name: fbUser.displayName || (fbUser.email ? fbUser.email.split('@')[0] : 'University Student'),
                  email: fbUser.email || '',
                  avatar:
                    fbUser.photoURL ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=faces',
                  role: 'mentee',
                  department: 'Computer Science & Engineering',
                  year: '2nd Year (Sophomore)',
                  bio: 'University student on MentorLink exploring mentorship opportunities.',
                  headline: 'Sophomore Student @ University',
                  skills: ['React', 'JavaScript', 'Data Structures'],
                  rating: 5.0,
                  reviewCount: 0,
                  isAvailable: true,
                  isOnline: true,
                  joinedDate: 'Nov 2026',
                  sessionsCompleted: 0,
                  hoursMentored: 0,
                };

            await setDoc(userDocRef, cleanFirestoreData(newUser), { merge: true });
            setCurrentUser(newUser);
            try {
              localStorage.setItem('mentorlink_active_persona', JSON.stringify(newUser));
            } catch {}
          }

          setIsLoggedIn(true);
        } catch (err) {
          console.error('Error synchronizing Firestore user state:', err);
          const matched = DEMO_USERS_LIST.find(
            (u) => u.email.toLowerCase() === (fbUser.email || '').toLowerCase()
          );
          if (matched) {
            const active = { ...matched, isOnline: true };
            setCurrentUser(active);
            try {
              localStorage.setItem('mentorlink_active_persona', JSON.stringify(active));
            } catch {}
          }
          setIsLoggedIn(true);
        }
      } else {
        // If not authenticated with Firebase and no cached persona
        if (typeof window !== 'undefined' && !localStorage.getItem('mentorlink_active_persona')) {
          setIsLoggedIn(false);
        }
      }
      setIsLoadingAuth(false);
    });

    return () => unsubscribe();
  }, []);

  // Login handler strictly separated from Sign-Up (never fall back to createUser on wrong password)
  const login = async (email: string, password = 'demo1234'): Promise<boolean> => {
    const cleanEmail = email.trim();
    try {
      const res = await signInWithEmailAndPassword(auth, cleanEmail, password);
      if (res.user) {
        const userDocRef = doc(db, 'users', res.user.uid);
        const snap = await getDoc(userDocRef);
        if (snap.exists()) {
          const userData = snap.data() as User;
          const activeUser = { ...userData, isOnline: true };
          setCurrentUser(activeUser);
          updateDoc(userDocRef, { isOnline: true, lastSeen: new Date().toISOString() }).catch(() => {});
          try {
            localStorage.setItem('mentorlink_active_persona', JSON.stringify(activeUser));
          } catch {}
        } else {
          const matchedDemo = DEMO_USERS_LIST.find(
            (u) => u.email.toLowerCase() === cleanEmail.toLowerCase()
          );
          if (matchedDemo) {
            const u = { ...matchedDemo, id: res.user.uid, isOnline: true };
            await setDoc(userDocRef, cleanFirestoreData(u), { merge: true });
            setCurrentUser(u);
            try {
              localStorage.setItem('mentorlink_active_persona', JSON.stringify(u));
            } catch {}
          }
        }
        setIsLoggedIn(true);
      }
      return true;
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      // User-friendly error messaging for sign-in failures
      if (
        error?.code === 'auth/invalid-credential' ||
        error?.code === 'auth/invalid-login-credentials' ||
        error?.code === 'auth/wrong-password' ||
        error?.code === 'auth/user-not-found'
      ) {
        throw new Error('Invalid email or password. Please try again.');
      } else if (error?.code === 'auth/invalid-email') {
        throw new Error('Please enter a valid university email address.');
      } else if (error?.code === 'auth/user-disabled') {
        throw new Error('This account has been disabled. Please contact support.');
      } else if (error?.code === 'auth/too-many-requests') {
        throw new Error('Too many failed attempts. Please try again in a few moments.');
      }
      throw new Error(error?.message || 'Invalid email or password. Please try again.');
    }
  };

  // Sign Up handler
  const signUp = async (data: SignUpData): Promise<boolean> => {
    try {
      const cred = await createUserWithEmailAndPassword(auth, data.email.trim(), data.password);
      const newUser: User = {
        id: cred.user.uid,
        name: data.name,
        email: data.email.trim(),
        phone: data.phone?.trim() || '',
        avatar:
          data.role === 'mentor'
            ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=faces'
            : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=faces',
        role: data.role,
        department: data.department,
        year: data.year,
        bio: data.bio || `Passionate ${data.role === 'mentor' ? 'Senior Mentor' : 'Junior Mentee'} on MentorLink.`,
        headline: data.headline || `${data.year} | ${data.department}`,
        companyOrLab: data.companyOrLab || '',
        skills: data.skills && data.skills.length > 0 ? data.skills : ['Communication', 'Peer Mentoring'],
        rating: 5.0,
        reviewCount: 0,
        isAvailable: true,
        isOnline: true,
        hourlyRate: data.role === 'mentor' ? 'Free for University Students' : '',
        linkedIn: '',
        github: '',
        joinedDate: 'Nov 2026',
        sessionsCompleted: 0,
        hoursMentored: 0,
      };

      await setDoc(doc(db, 'users', cred.user.uid), cleanFirestoreData(newUser), { merge: true });
      setCurrentUser(newUser);
      setIsLoggedIn(true);
      try {
        localStorage.setItem('mentorlink_active_persona', JSON.stringify(newUser));
      } catch {}
      return true;
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      if (error?.code === 'auth/email-already-in-use') {
        throw new Error('An account with this email already exists. Please sign in instead.');
      } else if (error?.code === 'auth/weak-password') {
        throw new Error('Password should be at least 6 characters.');
      } else if (error?.code === 'auth/invalid-email') {
        throw new Error('Please enter a valid university email address.');
      }
      throw new Error(error?.message || 'Could not create account. Please try again.');
    }
  };

  // Quick 1-click instant login for demo personas (guaranteed 1 click, no double-click needed)
  const loginWithPersona = async (targetUser: User): Promise<void> => {
    const demoAcc = DEMO_ACCOUNTS.find((d) => d.user.email.toLowerCase() === targetUser.email.toLowerCase());
    const password = demoAcc ? demoAcc.password : 'demo1234';
    const cleanEmail = targetUser.email.trim();

    // Mark previous user offline before switching accounts
    if (auth.currentUser && auth.currentUser.email?.toLowerCase() !== cleanEmail.toLowerCase()) {
      await updateDoc(doc(db, 'users', auth.currentUser.uid), {
        isOnline: false,
        lastSeen: new Date().toISOString(),
      }).catch(() => {});
    }

    // 1. Instantly set synchronous state so router.push('/') navigates immediately in ONE click
    const activeUser = { ...targetUser, isOnline: true };
    setCurrentUser(activeUser);
    setIsLoggedIn(true);
    setIsLoadingAuth(false);
    try {
      localStorage.setItem('mentorlink_active_persona', JSON.stringify(activeUser));
    } catch {}

    // 2. Perform Firebase Auth in parallel / background
    try {
      await signInWithEmailAndPassword(auth, cleanEmail, password);
    } catch (err: unknown) {
      const error = err as { code?: string };
      if (
        error?.code === 'auth/user-not-found' ||
        error?.code === 'auth/invalid-credential' ||
        error?.code === 'auth/invalid-login-credentials'
      ) {
        try {
          const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
          const userWithUid = { ...activeUser, id: cred.user.uid };
          await setDoc(doc(db, 'users', cred.user.uid), cleanFirestoreData(userWithUid), { merge: true });
          setCurrentUser(userWithUid);
          try {
            localStorage.setItem('mentorlink_active_persona', JSON.stringify(userWithUid));
          } catch {}
        } catch {
          // If creation fails, activeUser in state persists
        }
      }
    }

    // Set online status in Firestore
    if (auth.currentUser) {
      updateDoc(doc(db, 'users', auth.currentUser.uid), {
        isOnline: true,
        lastSeen: new Date().toISOString(),
      }).catch(() => {});
    }
  };

  const switchPersona = async (userId: string): Promise<void> => {
    const target = allPersonas.find((p) => p.id === userId);
    if (target) {
      await loginWithPersona(target);
    }
  };

  const updateRole = async (newRole: UserRole): Promise<void> => {
    const updated = { ...currentUser, role: newRole };
    setCurrentUser(updated);
    if (auth.currentUser) {
      await setDoc(doc(db, 'users', auth.currentUser.uid), { role: newRole }, { merge: true });
    }
  };

  const updateProfile = async (data: Partial<User>): Promise<void> => {
    const updated = { ...currentUser, ...data };
    setCurrentUser(updated);
    try {
      localStorage.setItem('mentorlink_active_persona', JSON.stringify(updated));
    } catch {}
    const targetUid = auth.currentUser?.uid || currentUser.id;
    if (targetUid) {
      await setDoc(doc(db, 'users', targetUid), cleanFirestoreData(data), { merge: true });
    }
  };

  const completeOnboarding = async (data: {
    role: UserRole;
    department: Department;
    year: AcademicYear;
    bio: string;
    skills: string[];
    headline: string;
  }): Promise<void> => {
    const updated: User = {
      ...currentUser,
      role: data.role,
      department: data.department,
      year: data.year,
      bio: data.bio || '',
      skills: data.skills || [],
      headline: data.headline || '',
    };
    setCurrentUser(updated);
    setOnboardingComplete(true);
    if (auth.currentUser) {
      await setDoc(doc(db, 'users', auth.currentUser.uid), cleanFirestoreData(updated), { merge: true });
    }
  };

  const logout = async (): Promise<void> => {
    try {
      if (auth.currentUser) {
        await updateDoc(doc(db, 'users', auth.currentUser.uid), {
          isOnline: false,
          lastSeen: new Date().toISOString(),
        }).catch(() => {});
      }
      if (typeof window !== 'undefined') {
        try {
          localStorage.removeItem('mentorlink_active_persona');
        } catch {}
      }
      await signOut(auth);
    } catch (e) {
      console.warn('Sign out error:', e);
    } finally {
      setIsLoggedIn(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        allPersonas,
        isLoggedIn,
        onboardingComplete,
        isLoadingAuth,
        login,
        signUp,
        loginWithPersona,
        switchPersona,
        updateRole,
        updateProfile,
        completeOnboarding,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
