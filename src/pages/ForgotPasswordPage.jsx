import { ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/common/Logo';
import { authService } from '../services/authService';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      await authService.forgotPassword({ email: email.trim() });
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Unable to send reset link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center bg-[#F2F1ED] px-4 py-12 dark:bg-[#111111]">
      <div className="mx-auto w-full max-w-md space-y-8">
        <div>
          <Logo variant="text" />
          <h1 className="mt-6 text-4xl font-black tracking-tight text-[#111111] dark:text-white">
            Reset Password
          </h1>
          <p className="mt-2 text-sm text-[#777777]">
            Enter your registered email to receive recovery instructions.
          </p>
        </div>

        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2E2E2E] dark:bg-[#181818]">
          {submitted ? (
            <div className="text-center space-y-4">
              <CheckCircle2 className="mx-auto h-9 w-9 text-[#2563EB]" />
              <div>
                <h2 className="text-base font-bold text-[#111111] dark:text-white">
                  Instructions Sent
                </h2>
                <p className="mt-2 text-xs text-[#777777] leading-relaxed">
                  With Amazon Cognito connected, a verification code would be sent to{' '}
                  <span className="font-bold text-[#111111] dark:text-white">
                    {email}
                  </span>
                  .
                </p>
              </div>
              <Link
                to="/login"
                className="inline-block bg-[#2563EB] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8]"
              >
                Return to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-2">
                  Registered Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-3 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 border-l-2 border-[#111111] bg-[#F2F1ED] px-3.5 py-2.5 text-xs font-semibold text-[#111111] dark:border-white dark:bg-[#111111] dark:text-white">
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#2563EB] py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {loading ? 'Sending...' : 'Send Reset Instructions'}
              </button>
            </form>
          )}
        </div>

        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}
