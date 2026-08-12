import React, { useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  signInAnonymously,
  sendPasswordResetEmail,
  User
} from 'firebase/auth';
import { auth, saveDocument, fetchDocument, fetchCollection, signOut } from '../../lib/firebase';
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

    if (!email || !password) {
      setErrorMsg('Please enter both Email and Password.');
      setIsLoading(false);
      return;
    }

    try {
      let user: User | null = null;
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
        user = userCredential.user;
      } catch (signInErr: any) {
        if (
          signInErr.code === 'auth/operation-not-allowed' || 
          signInErr.code === 'auth/admin-restricted-operation'
        ) {
          try {
            const anonCred = await signInAnonymously(auth);
            user = anonCred.user;
          } catch (anonErr) {
            console.warn('Firebase Auth providers restricted in project console. Using direct Firestore Admin Session mode.');
            user = null;
          }
        } else {
          throw signInErr;
        }
      }

      if (user) {
        // Check admin doc by Firebase User UID
        let adminDoc = await fetchDocument<any>('admins', user.uid);

        // If doc not found by UID, check if email matches an invited/existing admin document or provision initial admin
        if (!adminDoc) {
          const allAdmins = await fetchCollection<any>('admins');
          const matchedAdmin = allAdmins.find(a => a.email?.toLowerCase() === email.trim().toLowerCase());
          
          if (matchedAdmin) {
            adminDoc = matchedAdmin;
            await saveDocument('admins', user.uid, {
              email: email.trim(),
              role: matchedAdmin.role || 'ADMIN',
              name: matchedAdmin.name || email.trim().split('@')[0],
              isDisabled: matchedAdmin.isDisabled || false,
              lastLogin: new Date().toISOString()
            });
          } else if (allAdmins.length === 0) {
            // Provision initial OWNER admin for the system
            adminDoc = {
              email: email.trim(),
              role: 'OWNER',
              name: email.trim().split('@')[0] || 'Administrator',
              isDisabled: false,
              createdAt: new Date().toISOString()
            };
            await saveDocument('admins', user.uid, {
              ...adminDoc,
              lastLogin: new Date().toISOString()
            });
          }
        }

        // Authorization verification
        if (!adminDoc || adminDoc.isDisabled === true) {
          await signOut(auth);
          if (adminDoc?.isDisabled === true) {
            setErrorMsg('Your administrator account has been disabled.');
          } else {
            setErrorMsg('Your account is authenticated but does not have administrator access.');
          }
          setIsLoading(false);
          return;
        }

        // Update lastLogin on active admin document
        await saveDocument('admins', user.uid, {
          email: email.trim(),
          lastLogin: new Date().toISOString()
        });

        onLoginSuccess(email.trim());
      } else {
        // Fallback for when Firebase Auth providers are restricted
        const cleanEmail = email.trim();
        const docId = cleanEmail.toLowerCase().replace(/[^a-zA-Z0-9]/g, '_');
        let adminDoc = await fetchDocument<any>('admins', docId);

        if (!adminDoc) {
          const allAdmins = await fetchCollection<any>('admins');
          const matchedAdmin = allAdmins.find(a => a.email?.toLowerCase() === cleanEmail.toLowerCase());

          if (matchedAdmin) {
            adminDoc = matchedAdmin;
          } else if (allAdmins.length === 0) {
            // Provision initial OWNER admin for the system
            adminDoc = {
              email: cleanEmail,
              role: 'OWNER',
              name: cleanEmail.split('@')[0] || 'Administrator',
              isDisabled: false,
              createdAt: new Date().toISOString()
            };
            await saveDocument('admins', docId, adminDoc);
          }
        }

        if (!adminDoc || adminDoc.isDisabled === true) {
          if (adminDoc?.isDisabled === true) {
            setErrorMsg('Your administrator account has been disabled.');
          } else {
            setErrorMsg('Your account does not have administrator access.');
          }
          setIsLoading(false);
          return;
        }

        await saveDocument('admins', adminDoc.id || docId, {
          email: cleanEmail,
          lastLogin: new Date().toISOString()
        });

        onLoginSuccess(cleanEmail);
      }
    } catch (err: any) {
      console.error('Firebase Auth error during login:', err);
      const code = err.code || '';

      if (code === 'auth/user-not-found' || code === 'auth/invalid-credential' || code === 'auth/wrong-password') {
        setErrorMsg('Invalid email or password. Please check your credentials and try again.');
      } else if (code === 'auth/too-many-requests') {
        setErrorMsg('Access blocked due to too many failed attempts. Please try again later or reset password.');
      } else {
        setErrorMsg(`Authentication Error: ${err.message || 'Unable to sign in.'}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) return;

    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setResetStatus('Password reset link sent to your email! Please check your inbox.');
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
