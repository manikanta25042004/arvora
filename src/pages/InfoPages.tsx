import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { submitContactMessage } from '../services/arvoraApi';

export const AboutPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 space-y-12">
    <div className="space-y-4">
      <p className="text-xs font-medium text-[#2563B8]">About ARVORA</p>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#3B2366]">
        For minds yet to awaken.
      </h1>
      <p className="font-telugu text-xl text-[#2563B8]">ప్రతి కలకు ఒక దారి.</p>
      <p className="text-base sm:text-lg leading-relaxed text-[#5E5570]">
        Every individual has unique potential. ARVORA helps teenagers and young people discover that potential and provides a calm, structured direction to develop it—across technology, science, arts, agriculture, entrepreneurship, and creative media.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#E0D6BF] pt-10">
      <div className="bg-white border border-[#E0D6BF] rounded-2xl p-6 space-y-2">
        <h2 className="text-xl font-bold text-[#3B2366]">Our mission</h2>
        <p className="text-sm leading-relaxed text-[#5E5570]">
          Make interest discovery, beginner roadmaps, verified youth opportunities, and safe mentorship accessible without ads, dark patterns, or overwhelming noise.
        </p>
      </div>
      <div className="bg-white border border-[#E0D6BF] rounded-2xl p-6 space-y-2">
        <h2 className="text-xl font-bold text-[#3B2366]">Honesty by default</h2>
        <p className="text-sm leading-relaxed text-[#5E5570]">
          We clearly label placeholder data, never fabricate partnerships or student statistics, and never represent rule-based guides as psychological testing.
        </p>
      </div>
    </div>

    <div className="pt-4">
      <Link
        to="/discover"
        className="inline-flex px-6 py-3 rounded-full bg-[#3B2366] text-white text-sm font-semibold hover:bg-[#2563B8]"
      >
        Discover Your Path
      </Link>
    </div>
  </div>
);

export const ContactPage: React.FC = () => {
  const { user, openAuthModal } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !user.emailVerified) {
      openAuthModal('signin');
      return;
    }
    setState('sending');
    try {
      await submitContactMessage(user.uid, {
        senderName: name || user.displayName || 'Visitor',
        senderEmail: email || user.email || '',
        subject,
        message,
      });
      setState('sent');
      setSubject('');
      setMessage('');
    } catch {
      setState('error');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-medium text-[#2563B8]">Contact</p>
        <h1 className="text-4xl font-bold tracking-tight text-[#3B2366]">Get in touch with ARVORA.</h1>
        <p className="text-sm text-[#5E5570]">
          Placeholder contact email: <span className="font-semibold text-[#261E38]">hello@arvora-platform.example</span>
        </p>
      </div>

      <div className="bg-white border border-[#E0D6BF] rounded-3xl p-6 sm:p-8">
        {state === 'sent' ? (
          <div className="py-10 text-center space-y-3">
            <div className="w-11 h-11 rounded-full bg-[#F1EBD9] text-[#3B2366] mx-auto flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#3B2366]">Inquiry sent.</h2>
            <p className="text-sm text-[#5E5570]">Your message has been delivered to ARVORA administrators.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
              <input required type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} className="px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            </div>
            <input required placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            <textarea required minLength={10} rows={5} placeholder="How can we help?" value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E0D6BF] bg-[#FAF6EC] text-sm" />
            {state === 'error' && <p className="text-xs text-[#991B1B]">Could not send right now. Please try again.</p>}
            <button disabled={state === 'sending'} type="submit" className="px-6 py-3 rounded-full bg-[#3B2366] text-white text-sm font-semibold">
              {!user ? 'Sign in to submit inquiry' : state === 'sending' ? 'Sending...' : 'Send inquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const PrivacyPage: React.FC = () => (
  <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 space-y-6">
    <p className="text-xs font-medium text-[#2563B8]">Privacy Policy (Template)</p>
    <h1 className="text-4xl font-bold text-[#3B2366]">Youth-first privacy & data minimization.</h1>
    <div className="space-y-4 text-sm leading-relaxed text-[#5E5570]">
      <p>ARVORA is built to serve teenagers and young learners safely. We collect only the minimum information required to save profiles, selected interests, learning progress, and mentorship requests.</p>
      <p>Private student data (profiles, discovery answers, enrollments, saved items, and mentorship requests) is restricted to the owning user and verified administrators through strict database security rules.</p>
      <p>Mentor profiles published publicly never display private email addresses, phone numbers, or street addresses.</p>
      <p>This template policy should be reviewed with qualified legal counsel prior to broad public release.</p>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 space-y-6">
    <p className="text-xs font-medium text-[#2563B8]">Terms of Use (Template)</p>
    <h1 className="text-4xl font-bold text-[#3B2366]">Respectful learning & clear expectations.</h1>
    <div className="space-y-4 text-sm leading-relaxed text-[#5E5570]">
      <p>Learners, mentors, and educators agree to communicate respectfully, refrain from sharing personal contact information in public forms, and avoid harassment or misrepresentation.</p>
      <p>Interest discovery results are rule-based educational suggestions and do not constitute clinical, psychological, or career guarantees.</p>
      <p>Opportunity listings marked as "Demonstration Placeholder" are sample entries only. Always verify external application links, deadlines, and eligibility directly with the sponsoring organization.</p>
    </div>
  </div>
);
