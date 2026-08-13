import React, { useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  sendPasswordResetEmail,
  User
} from 'firebase/auth';
import { auth, saveDocument } from '../../lib/firebase';
import { OFFICIAL_LOGO_URL } from '../../data/schoolData';
import { Lock, Mail, Key, AlertCircle, CheckCircle2, ArrowLeft } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: (userEmail: string) => void;
  onBackToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBackToSite }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Password reset modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetStatus, setResetStatus] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    const cleanEmail = email.trim();
    const cleanPassword = password;

    if (!cleanEmail || !cleanPassword) {
      setErrorMsg('Please enter both Email and Password.');
      setIsLoading(false);
      return;
    }

    try {
      // 1. Authenticate with Firebase Authentication
      const userCredential = await signInWithEmailAndPassword(auth, cleanEmail, cleanPassword);
      const user: User = userCredential.user;

      if (!user) {
        setErrorMsg('Authentication failed: No user returned from Firebase.');
        setIsLoading(false);
        return;
      }

      // 2. Record login timestamp under admins/{user.uid} in Firestore
      try {
        await saveDocument('admins', user.uid, {
          email: user.email || cleanEmail,
          uid: user.uid,
          lastLogin: new Date().toISOString()
        });
      } catch (docErr) {
        console.warn('Optional admin metadata update in Firestore:', docErr);
      }

      onLoginSuccess(user.email || cleanEmail);
    } catch (err: any) {
      console.error('Firebase Authentication error during sign-in:', err);
      const code = err?.code || '';

      if (
        code === 'auth/invalid-credential' || 
        code === 'auth/user-not-found' || 
        code === 'auth/wrong-password'
      ) {
        setErrorMsg('Incorrect email or password. Please verify the credentials match the user created in Firebase Console.');
      } else if (code === 'auth/invalid-email') {
        setErrorMsg('Please enter a valid email address.');
      } else if (code === 'auth/user-disabled') {
        setErrorMsg('This administrator account has been disabled in Firebase Console.');
      } else if (code === 'auth/too-many-requests') {
        setErrorMsg('Access temporarily blocked due to too many failed attempts. Please try again later or reset password.');
      } else if (code === 'auth/operation-not-allowed') {
        setErrorMsg('Firebase Email/Password authentication must be enabled in Firebase Console (Authentication > Sign-in method > Email/Password).');
      } else if (code === 'auth/network-request-failed') {
        setErrorMsg('Network error: Unable to connect to Firebase authentication servers.');
      } else {
        setErrorMsg(err.message || 'Firebase authentication failed. Please check your credentials.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) return;

    try {
      await sendPasswordResetEmail(auth, resetEmail.trim());
      setResetStatus('Password reset link sent! Please check your email inbox.');
    } catch (err: any) {
      console.error('Password reset error:', err);
      setResetStatus(`Failed to send reset email: ${err.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-800">
        
        {/* Back Button */}
        <button
          onClick={onBackToSite}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Main Website</span>
        </button>

        {/* Institution Logo & Header */}
        <div className="text-center space-y-2">
          <img 
            src={OFFICIAL_LOGO_URL} 
            alt="Little Flower School Seal" 
            className="w-16 h-16 mx-auto object-contain rounded-full border p-1 border-slate-200"
            referrerPolicy="no-referrer"
          />
          <h2 className="text-2xl font-bold font-serif text-slate-900">
            CMS Admin Portal
          </h2>
          <p className="text-xs text-slate-500">
            Little Flower School, Kalyan Bhadarsa, Ayodhya
          </p>
        </div>

        {/* Feedback Messages */}
        {errorMsg && (
          <div className="bg-rose-50 border border-rose-200 text-rose-900 p-3.5 rounded-xl text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
            <p>{errorMsg}</p>
          </div>
        )}

        {successMsg && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-3.5 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form Fields - Always Load Completely Empty */}
        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-slate-800 flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-sky-800" />
              Email
            </label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-800 text-slate-900 font-sans"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-800 flex items-center gap-1">
              <Key className="w-3.5 h-3.5 text-sky-800" />
              Password
            </label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-800 text-slate-900 font-sans"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-sky-900 hover:bg-sky-950 text-white font-bold text-sm py-3.5 rounded-xl shadow-md transition flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4 text-amber-300" />
            <span>{isLoading ? "Authenticating..." : "LOGIN"}</span>
          </button>
        </form>

        {/* Forgot Password Link */}
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => {
              setResetEmail(email);
              setShowForgotModal(true);
            }}
            className="text-xs font-bold text-sky-900 hover:text-sky-950 hover:underline transition"
          >
            Forgot Password?
          </button>
        </div>

      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl relative text-xs">
            <h3 className="font-bold text-slate-900 text-base font-serif">Reset Admin Password</h3>
            <p className="text-slate-600">
              Enter your registered administrator email address to receive a secure password reset link.
            </p>

            <form onSubmit={handleForgotPassword} className="space-y-3">
              <input 
                type="email" 
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="Enter admin email"
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-800 text-slate-900"
                required
              />

              {resetStatus && (
                <p className="p-2.5 rounded-lg bg-slate-100 text-slate-800 font-medium">{resetStatus}</p>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold py-2 rounded-xl"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-sky-900 hover:bg-sky-950 text-white font-bold py-2 rounded-xl"
                >
                  Send Reset Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
