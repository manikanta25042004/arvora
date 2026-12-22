import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, BOOTSTRAP_ADMIN_EMAIL, db, googleProvider, testConnection } from '../lib/firebase';
import type { AgeRange, EducationLevel, ProfileRecord } from '../lib/types';
import { createOrUpdateProfile, fetchProfile } from '../services/arvoraApi';

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: ProfileRecord | null;
  isAdmin: boolean;
  authModalOpen: boolean;
  authModalTab: 'signin' | 'register' | 'reset';
  openAuthModal: (tab?: 'signin' | 'register' | 'reset') => void;
  closeAuthModal: () => void;
  signInWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (params: {
    fullName: string;
    email: string;
    password: string;
    ageRange: AgeRange;
    educationLevel: EducationLevel;
    location: string;
    interests: string[];
  }) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'signin' | 'register' | 'reset'>('signin');

  const checkAdminAndProfile = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      setProfile(null);
      setIsAdmin(false);
      return;
    }

    // Check admin status (email_verified required for bootstrapped admin email)
    let adminFlag =
      Boolean(currentUser.emailVerified) &&
      currentUser.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase();

    if (!adminFlag) {
      try {
        const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
        adminFlag = adminDoc.exists();
      } catch {
        adminFlag = false;
      }
    }
    setIsAdmin(adminFlag);

    if (!currentUser.emailVerified) {
      setProfile(null);
      return;
    }

    try {
      const existing = await fetchProfile(currentUser.uid);
      if (existing) {
        setProfile(existing);
      } else {
        const defaultName = (currentUser.displayName || currentUser.email?.split('@')[0] || 'ARVORA Learner').slice(0, 120);
        await createOrUpdateProfile(
          currentUser.uid,
          {
            fullName: defaultName,
            email: currentUser.email || 'user@example.com',
            ageRange: '16-18',
            educationLevel: 'high-school',
            location: '',
            bio: '',
            interests: [],
          },
          false,
        );
        const created = await fetchProfile(currentUser.uid);
        setProfile(created);
      }
    } catch (error) {
      console.error('Profile sync error:', error);
    }
  }, []);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      await checkAdminAndProfile(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, [checkAdminAndProfile]);

  const openAuthModal = useCallback((tab: 'signin' | 'register' | 'reset' = 'signin') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
    setAuthModalOpen(false);
  }, []);

  const loginWithEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), password);
    setAuthModalOpen(false);
  }, []);

  const registerWithEmail = useCallback(
    async (params: {
      fullName: string;
      email: string;
      password: string;
      ageRange: AgeRange;
      educationLevel: EducationLevel;
      location: string;
      interests: string[];
    }) => {
      const cred = await createUserWithEmailAndPassword(auth, params.email.trim(), params.password);
      await updateProfile(cred.user, { displayName: params.fullName.trim() });
      await sendEmailVerification(cred.user);
      setAuthModalOpen(false);
    },
    [],
  );

  const resetPassword = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (auth.currentUser) {
      await checkAdminAndProfile(auth.currentUser);
    }
  }, [checkAdminAndProfile]);

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        profile,
        isAdmin,
        authModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        signInWithGoogle,
        loginWithEmail,
        registerWithEmail,
        resetPassword,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
