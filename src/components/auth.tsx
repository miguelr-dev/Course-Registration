import type { ReactNode } from 'react';
import { useStore } from '../data/store';
import { ALLOWED_DOMAINS } from '../lib/auth';
import { Banner } from './ui';

/** Clerk components styled to the tokens in global.css. */
export const clerkAppearance = {
  variables: {
    colorPrimary: '#1F4E79',
    colorText: '#1A2433',
    colorTextSecondary: '#5F6B7A',
    colorBackground: '#FFFFFF',
    colorInputBackground: '#FFFFFF',
    colorInputText: '#1A2433',
    colorDanger: '#DC2626',
    colorSuccess: '#065F46',
    colorWarning: '#92400E',
    fontFamily: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    fontSize: '14px',
    borderRadius: '6px',
  },
  elements: {
    rootBox: { width: '100%' },
    cardBox: { width: '100%', boxShadow: '0 1px 3px rgba(20, 43, 69, 0.08)', border: '1px solid #DDE1E7', borderRadius: '6px' },
    card: { boxShadow: 'none', padding: '28px' },
    formButtonPrimary: { height: '40px', fontSize: '13px', fontWeight: 600, textTransform: 'none', boxShadow: 'none', backgroundImage: 'none', backgroundColor: '#1F4E79', '&:hover': { backgroundColor: '#173B5C' } },
    formFieldInput: { height: '38px', borderColor: '#DDE1E7' },
    footer: { background: '#F5F6F8' },
  },
} as const;

export function AuthFrame({ children, below }: { children: ReactNode; below?: ReactNode }) {
  return (
    <div className="login">
      <aside className="login-brand" aria-hidden="true">
        <div className="login-wordmark">SignMeUp<small>Course registration</small></div>
        <div className="login-pitch">
          <h2>Registration, records and grades in one place.</h2>
          <ul>
            <li>Search classes and register one course at a time</li>
            <li>See your record, GPA and approved major outline</li>
            <li>Advisors, faculty and the registrar work from the same data</li>
          </ul>
        </div>
        <div className="login-foot">CS 532 · Course registration prototype</div>
      </aside>
      <main className="login-main">
        <div className="stack login-panel">
          <div className="login-head">
            <div className="login-mobile-mark">SignMeUp</div>
            <div className="help">Sign in with your <strong>@{ALLOWED_DOMAINS[0]}</strong> email address.</div>
          </div>
          {children}
          {below && <div className="help" style={{ textAlign: 'center', lineHeight: 1.6 }}>{below}</div>}
        </div>
      </main>
    </div>
  );
}

/** Signed in through Clerk with an address outside the allowed domain. */
export function NotAllowed() {
  const { session, signOut } = useStore();
  return (
    <AuthFrame>
      <div className="card">
        <h2 style={{ fontSize: 18 }}>This address cannot use SignMeUp</h2>
        <Banner kind="error">
          <strong>Signed in as {session.email}, which is not an @{ALLOWED_DOMAINS[0]} address.</strong> SignMeUp accepts SDSU addresses only. Sign out, then sign in or create an account with your @{ALLOWED_DOMAINS[0]} email.
        </Banner>
        <button className="btn lg" onClick={signOut}>Sign out</button>
      </div>
    </AuthFrame>
  );
}

export function Loading({ text = 'Loading…' }: { text?: string }) {
  return (
    <div className="login">
      <div className="loader" role="status" aria-live="polite">
        <div className="loader-brand">SignMeUp</div>
        <span className="spinner" aria-hidden />
        <span className="help">{text}</span>
      </div>
    </div>
  );
}

export function MissingConfig() {
  return (
    <AuthFrame>
      <div className="card">
        <h2 style={{ fontSize: 18 }}>Sign-in is not configured</h2>
        <Banner kind="error"><strong>VITE_CLERK_PUBLISHABLE_KEY is not set.</strong> Copy .env.example to .env.local and add the Clerk publishable key, then restart the dev server.</Banner>
      </div>
    </AuthFrame>
  );
}
