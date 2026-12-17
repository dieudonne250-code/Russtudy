import { Outlet, useLocation } from 'react-router-dom';
import { Suspense, useEffect } from 'react';
import Sidebar from './Sidebar.jsx';
import MobileNav from './MobileNav.jsx';
import ErrorBoundary from '../ui/ErrorBoundary.jsx';
import Notice from '../ui/Notice.jsx';
import { useProgress } from '../../context/ProgressContext.jsx';

export default function AppLayout() {
  const { pathname } = useLocation();
  const { saveError } = useProgress();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="app">
      <Sidebar />
      <MobileNav />
      <main className="main">
        <div className="page">
          {saveError && <div style={{ marginBottom: 16 }}><Notice tone="warn">Progress could not be saved: browser storage is unavailable or full (private browsing can cause this).</Notice></div>}
          <ErrorBoundary key={pathname}>
            <Suspense fallback={<p className="muted" role="status">Loading…</p>}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </div>
      </main>
    </div>
  );
}
