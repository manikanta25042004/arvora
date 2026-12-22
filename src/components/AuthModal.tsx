import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { INTEREST_CATEGORIES } from '../data/catalog';
import type { AgeRange, EducationLevel } from '../lib/types';

function friendlyAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code || '';
  if (code === 'auth/popup-closed-by-user') return 'Sign-in window closed before completing.';
  if (code === 'auth/operation-not-allowed') {
    return 'Email/password sign-in is not yet enabled in the Firebase Console. Use Continue with Google right now, or enable Email/Password under Authentication → Sign-in method.';
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Email or password did not match an account.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'An account already exists with this email. Try signing in instead.';
  }
  if (code === 'auth/weak-password') {
    return 'Please choose a password with at least 6 characters.';
  }
  return err instanceof Error ? err.message : 'Authentication could not be completed.';
}

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    authModalTab,
    openAuthModal,
    closeAuthModal,
    signInWithGoogle,
    loginWithEmail,
    registerWithEmail,
    resetPassword,
  } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ageRange, setAgeRange] = useState<AgeRange>('16-18');
  const [educationLevel, setEducationLevel] = useState<EducationLevel>('high-school');
  const [location, setLocation] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  if (!authModalOpen) return null;

  const toggleInterest = (slug: string) => {
    setSelectedInterests((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length < 6 ? [...prev, slug] : prev,
    );
  };

  const handleGoogle = async () => {
    setError('');
    setNotice('');
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setBusy(true);
    try {
      if (authModalTab === 'signin') {
        if (!password) {
          setError('Please enter your password.');
          setBusy(false);
          return;
        }
        await loginWithEmail(email, password);
      } else if (authModalTab === 'register') {
        if (fullName.trim().length < 2) {
          setError('Please enter your full name.');
          setBusy(false);
          return;
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters.');
          setBusy(false);
          return;
        }
        await registerWithEmail({
          fullName,
          email,
          password,
          ageRange,
          educationLevel,
          location,
          interests: selectedInterests,
        });
        setNotice('Verification email sent. Please verify your email before saving private records.');
      } else {
        await resetPassword(email);
        setNotice('If an account exists for that email, a password reset link has been sent.');
      }
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2366]/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="ARVORA account access"
    >
      <div className="bg-white border border-[#E0D6BF] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Close sign in dialog"
          className="absolute top-5 right-5 p-2 rounded-full text-[#5E5570] hover:bg-[#F1EBD9] hover:text-[#3B2366] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1 pr-10">
          <p className="text-xs font-medium text-[#2563B8]">ARVORA Account</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#3B2366]">
            {authModalTab === 'signin'
              ? 'Welcome back.'
              : authModalTab === 'register'
                ? 'Start your direction.'
                : 'Reset password.'}
          </h2>
          <p className="text-sm text-[#5E5570]">
            Save interests, learning progress, and mentorship requests securely.
          </p>
        </div>

        <div className="flex gap-1 p-1 bg-[#F1EBD9] rounded-xl mt-6">
          {(['signin', 'register', 'reset'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setError('');
                setNotice('');
                openAuthModal(tab);
              }}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                authModalTab === tab ? 'bg-white text-[#3B2366]' : 'text-[#5E5570] hover:text-[#3B2366]'
              }`}
            >
              {tab === 'signin' ? 'Sign in' : tab === 'register' ? 'Register' : 'Reset'}
            </button>
          ))}
        </div>

        {authModalTab !== 'reset' && (
          <div className="mt-5">
            <button
              type="button"
              onClick={handleGoogle}
              disabled={busy}
              className="w-full py-3 px-4 rounded-xl bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8] transition-colors disabled:opacity-60 flex items-center justify-center gap-2.5"
            >
              <span>{busy ? 'Connecting...' : 'Continue with Google'}</span>
            </button>
            <div className="flex items-center gap-3 my-5 text-xs text-[#5E5570]">
              <span className="flex-1 h-px bg-[#E0D6BF]" />
              <span>or use email</span>
              <span className="flex-1 h-px bg-[#E0D6BF]" />
            </div>
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3.5 text-xs leading-relaxed text-[#991B1B]">
            {error}
          </div>
        )}
        {notice && (
          <div className="mb-4 rounded-xl bg-[#E7F7EE] border border-[#A8DFC0] p-3.5 text-xs leading-relaxed text-[#3B2366]">
            {notice}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {authModalTab === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Full name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm focus:bg-white transition-colors"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm focus:bg-white transition-colors"
            />
          </div>

          {authModalTab !== 'reset' && (
            <div>
              <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="At least 6 characters"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm focus:bg-white transition-colors"
              />
            </div>
          )}

          {authModalTab === 'register' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Age range</label>
                  <select
                    value={ageRange}
                    onChange={(e) => setAgeRange(e.target.value as AgeRange)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm"
                  >
                    <option value="13-15">13–15</option>
                    <option value="16-18">16–18</option>
                    <option value="19-22">19–22</option>
                    <option value="23+">23+</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Education level</label>
                  <select
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm"
                  >
                    <option value="middle-school">Middle school</option>
                    <option value="high-school">High school</option>
                    <option value="undergraduate">Undergraduate</option>
                    <option value="graduate">Graduate</option>
                    <option value="self-learner">Self-learner</option>
                    <option value="educator">Educator</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#261E38] mb-1.5">Location (optional)</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City or region"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#261E38] mb-2">
                  Select initial interests (optional, up to 6)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {INTEREST_CATEGORIES.slice(0, 8).map((cat) => {
                    const active = selectedInterests.includes(cat.slug);
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => toggleInterest(cat.slug)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-[#3B2366] text-white border-[#3B2366]'
                            : 'bg-[#FAF6EC] text-[#261E38] border-[#E0D6BF] hover:bg-[#F1EBD9]'
                        }`}
                      >
                        {cat.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full py-2.5 px-4 rounded-xl border border-[#3B2366] text-[#3B2366] text-sm font-semibold hover:bg-[#F1EBD9] transition-colors disabled:opacity-60"
          >
            {busy
              ? 'Please wait...'
              : authModalTab === 'signin'
                ? 'Sign in with email'
                : authModalTab === 'register'
                  ? 'Create student account'
                  : 'Send reset link'}
          </button>
        </form>
      </div>
    </div>
  );
};
