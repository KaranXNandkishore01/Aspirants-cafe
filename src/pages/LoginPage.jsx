import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/common/Logo';
import { useApp } from '../hooks/useApp';

export function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid academic or personal email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await login({ email: email.trim(), password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.');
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
            Sign In
          </h1>
          <p className="mt-2 text-sm text-[#777777]">
            Access your saved study materials, uploads, and workspace.
          </p>
        </div>

        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2E2E2E] dark:bg-[#181818]">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-3 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777]">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] hover:underline"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-3 pr-10 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777777] hover:text-[#111111] dark:hover:text-white cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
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
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <button
              type="button"
              onClick={() => {
                setEmail('admin@aspirantscafe.edu');
                setPassword('Admin@2026');
                setError('');
              }}
              className="w-full border border-[#D9D9D9] bg-[#F2F1ED] py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#111111] dark:text-white cursor-pointer"
            >
              Fill Admin Credentials
            </button>
          </form>

          <p className="mt-6 pt-4 border-t border-[#D9D9D9] text-[11px] uppercase tracking-wider text-[#777777] dark:border-[#2E2E2E]">
            Local Session &bull; Ready for Amazon Cognito
          </p>
        </div>

        <p className="text-xs uppercase tracking-wider text-[#777777]">
          New to AspirantsCafe?{' '}
          <Link
            to="/register"
            className="font-bold text-[#2563EB] hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
