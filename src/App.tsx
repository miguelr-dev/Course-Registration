import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Component, lazy, Suspense, type ComponentType, type ReactNode } from 'react';
import { ClerkProvider } from '@clerk/react';
import { ui } from '@clerk/ui';
import { StoreProvider, useStore } from './data/store';
import type { Subsystem } from './data/types';
import { Loading, MissingConfig, NotAllowed } from './components/auth';
import Login from './screens/Login';
import SignUpScreen from './screens/SignUp';
import { HOME_PATH, MODULES } from './modules';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined;

/**
 * After a new deploy, a tab opened earlier still asks for the previous build's screen files, which no
 * longer exist. Reload once to pick up the current build instead of showing a blank page; the flag stops
 * a reload loop if the file is genuinely unavailable.
 */
const RELOAD_KEY = 'signmeup.reloadedForUpdate';
function loadScreen(load: () => Promise<{ default: ComponentType }>) {
  return () => load().then((m) => { sessionStorage.removeItem(RELOAD_KEY); return m; }, (err: unknown) => {
    if (!sessionStorage.getItem(RELOAD_KEY)) { sessionStorage.setItem(RELOAD_KEY, '1'); window.location.reload(); return new Promise<never>(() => {}); }
    throw err;
  });
}
window.addEventListener('vite:preloadError', (e) => { if (!sessionStorage.getItem(RELOAD_KEY)) { e.preventDefault(); sessionStorage.setItem(RELOAD_KEY, '1'); window.location.reload(); } });

/** Any screen that fails to render shows a way back instead of a blank page. */
class ScreenErrorBoundary extends Component<{ children: ReactNode; resetKey: string }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidUpdate(prev: { resetKey: string }) { if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null }); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
        <div className="card" style={{ maxWidth: 440, padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0 }}>This screen could not be shown</h2>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14 }}>SignMeUp may have just been updated. Reload to get the latest version; nothing you saved is lost.</p>
          <div className="cluster"><button className="btn" onClick={() => window.location.reload()}>Reload</button><a className="btn secondary" href="/">Go to home</a></div>
        </div>
      </div>
    );
  }
}

function SafeScreen({ children }: { children: ReactNode }) {
  const { pathname, search } = useLocation();
  return <ScreenErrorBoundary resetKey={pathname + search}>{children}</ScreenErrorBoundary>;
}

// One lazily loaded screen per module route, created once so React keeps the component identity.
const ROUTES = MODULES.flatMap((m) => m.routes.map((r) => ({ area: m.code, path: r.path, Screen: lazy(loadScreen(r.load)) as ComponentType })));

/** Clerk's prebuilt UI is bundled (`ui` from @clerk/ui) rather than fetched from its CDN, and Clerk drives its own routes (sign-in steps, password reset) through React Router so the SPA never hard-reloads. */
function ClerkWithRouter({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  return (
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY!}
      ui={ui}
      routerPush={(to) => navigate(to)}
      routerReplace={(to) => navigate(to, { replace: true })}
      signInUrl="/login"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/"
      signUpFallbackRedirectUrl="/"
      afterSignOutUrl="/login"
    >
      {children}
    </ClerkProvider>
  );
}

function Guard({ area, children }: { area: Subsystem; children: ReactNode }) {
  const { user, session } = useStore();
  const loc = useLocation();
  if (!session.ready) return <Loading />;
  if (session.denied) return <NotAllowed />;
  if (!user) return session.email ? <Loading text="Setting up your account…" /> : <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  if (!user.access.includes(area)) {
    const first = user.access.find((a) => HOME_PATH[a] !== loc.pathname) ?? user.access[0];
    return first ? <Navigate to={HOME_PATH[first]} replace /> : <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

/** "/" is the home screen of the module that owns it (REG); users without that area go to their first module instead. */
function Home({ area, children }: { area: Subsystem; children: ReactNode }) {
  const { user, session } = useStore();
  if (!session.ready) return <Loading />;
  if (session.denied) return <NotAllowed />;
  if (!user) return session.email ? <Loading text="Setting up your account…" /> : <Navigate to="/login" replace />;
  if (user.access.includes(area)) return <Guard area={area}>{children}</Guard>;
  const first = user.access.find((a) => HOME_PATH[a] !== '/');
  return first ? <Navigate to={HOME_PATH[first]} replace /> : <Navigate to="/login" replace />;
}

export default function App() {
  if (!PUBLISHABLE_KEY) return <MissingConfig />;
  return (
    <BrowserRouter>
      <ClerkWithRouter>
        <StoreProvider>
          <Routes>
            <Route path="/login/*" element={<Login />} />
            <Route path="/sign-up/*" element={<SignUpScreen />} />
            {ROUTES.map(({ area, path, Screen }) => {
              const screen = <SafeScreen><Suspense fallback={<Loading />}><Screen /></Suspense></SafeScreen>;
              return <Route key={path} path={path} element={path === '/' ? <Home area={area}>{screen}</Home> : <Guard area={area}>{screen}</Guard>} />;
            })}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </StoreProvider>
      </ClerkWithRouter>
    </BrowserRouter>
  );
}
