import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { loadAppTheme, saveAppTheme } from './engine/storage';
import { AppNavbar } from './components/layout/AppNavbar';
import { AppFooter } from './components/layout/AppFooter';
import { LandingPage } from './pages/LandingPage';
import { HomePage } from './pages/HomePage';
import { VerticalsPage } from './pages/VerticalsPage';
import { AboutPage } from './pages/AboutPage';
import { HelpPage } from './pages/HelpPage';
import { PreviewPage } from './pages/PreviewPage';
import { EditorPage } from './pages/EditorPage';

const AppLayout: React.FC<{ theme: 'light' | 'dark'; onToggleTheme: () => void }> = ({
  theme,
  onToggleTheme,
}) => {
  const location = useLocation();
  const isFullWorkspace =
    location.pathname.startsWith('/editor/') || location.pathname.startsWith('/preview/');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {!isFullWorkspace && <AppNavbar theme={theme} onToggleTheme={onToggleTheme} />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/verticals" element={<VerticalsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/preview/:templateId" element={<PreviewPage />} />
          <Route path="/editor/:templateId" element={<EditorPage />} />
        </Routes>
      </main>
      {!isFullWorkspace && <AppFooter />}
    </div>
  );
};

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadAppTheme());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    saveAppTheme(theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <AppLayout
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />
    </BrowserRouter>
  );
}

export default App;
