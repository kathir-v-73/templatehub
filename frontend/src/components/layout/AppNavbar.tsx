import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Moon, Sun, Sparkles } from 'lucide-react';
import { A2Logo } from './A2Logo';

interface AppNavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/verticals', label: 'Verticals' },
  { to: '/design-your-own-website', label: 'Design Your Own Website' },
  { to: '/about', label: 'About' },
  { to: '/help', label: 'Help' },
];

export const AppNavbar: React.FC<AppNavbarProps> = ({ theme, onToggleTheme }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#1B1934]/12 dark:border-[#C9C6D8]/15 bg-[#F6F3EC]/90 dark:bg-[#1B1934]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="hover:opacity-90 transition-opacity">
          <A2Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#FF5F2E] text-white shadow-sm'
                    : 'text-[#5F5C72] hover:text-[#1B1934] hover:bg-[#1B1934]/5 dark:text-[#C9C6D8] dark:hover:text-[#F6F3EC] dark:hover:bg-white/10'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle light/dark mode"
            className="p-2.5 rounded-xl border border-[#1B1934]/15 dark:border-[#C9C6D8]/20 text-[#1B1934] dark:text-[#F6F3EC] hover:bg-[#1B1934]/5 dark:hover:bg-white/10 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/verticals"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl a2-gradient text-white text-sm font-semibold shadow-md shadow-[#FF5F2E]/20 hover:opacity-95 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Explore 250 Templates</span>
          </Link>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden flex items-center gap-1 overflow-x-auto px-4 pb-2.5">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                isActive
                  ? 'bg-[#FF5F2E] text-white'
                  : 'text-[#5F5C72] dark:text-[#C9C6D8] bg-[#1B1934]/5 dark:bg-white/10'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </header>
  );
};
