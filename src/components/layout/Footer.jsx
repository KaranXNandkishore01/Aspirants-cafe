import { Github, Linkedin, Mail, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-3 max-w-md text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Your Knowledge Hub. Your Success Journey. A collaborative cloud-powered digital library for university notes, previous-year question papers, and exam preparation.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="#github"
                onClick={(e) => e.preventDefault()}
                aria-label="GitHub"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="#linkedin"
                onClick={(e) => e.preventDefault()}
                aria-label="LinkedIn"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:support@aspirantscafe.edu"
                aria-label="Email"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="#website"
                onClick={(e) => e.preventDefault()}
                aria-label="Website"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Platform
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/resources" className="hover:text-blue-700 dark:hover:text-blue-400">
                  Resource Library
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-blue-700 dark:hover:text-blue-400">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/upload" className="hover:text-blue-700 dark:hover:text-blue-400">
                  Upload Materials
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-blue-700 dark:hover:text-blue-400">
                  Account Profile
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Account & Cloud
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/login" className="hover:text-blue-700 dark:hover:text-blue-400">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-blue-700 dark:hover:text-blue-400">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/forgot-password" className="hover:text-blue-700 dark:hover:text-blue-400">
                  Reset Password
                </Link>
              </li>
              <li className="text-xs text-slate-400 pt-1">
                Architected for AWS Amplify, S3 & Cognito
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <p>© {new Date().getFullYear()} AspirantsCafe. All rights reserved.</p>
          <p>Built for students, engineers, and competitive exam aspirants.</p>
        </div>
      </div>
    </footer>
  );
}
