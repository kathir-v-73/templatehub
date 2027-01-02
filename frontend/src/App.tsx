import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { loadAppTheme, saveAppTheme } from './engine/storage';
import { AppNavbar } from './components/layout/AppNavbar';
import { AppFooter } from './components/layout/AppFooter';
import { HomePage } from './pages/HomePage';
import { VerticalsPage } from './pages/VerticalsPage';
import { AboutPage } from './pages/AboutPage';
import { HelpPage } from './pages/HelpPage';
import { PreviewPage } from './pages/PreviewPage';
import { EditorPage } from './pages/EditorPage';
import { DesignOwnWebsitePage } from './pages/DesignOwnWebsitePage';

const AppLayout: React.FC<{ theme: 'light' | 'dark'; onToggleTheme: () => void }> = ({
  theme,
  onToggleTheme,
}) => {
  const location = useLocation();
  const isFullWorkspace =
    location.pathname.startsWith('/editor/') ||
    location.pathname.startsWith('/preview/') ||
    location.pathname.startsWith('/design-your-own-website');

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#1B1934] dark:bg-[#1B1934] dark:text-[#F6F3EC]">
      {!isFullWorkspace && <AppNavbar theme={theme} onToggleTheme={onToggleTheme} />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/verticals" element={<VerticalsPage />} />
          <Route path="/design-your-own-website" element={<DesignOwnWebsitePage />} />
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
