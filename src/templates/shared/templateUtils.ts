import { useEffect, useState } from 'react';

export function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function isNotPastDate(dateStr: string): boolean {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  return dateStr >= getTodayIso();
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

export function isValidEmail(email: string): boolean {
  if (!email.trim()) return true; // optional unless required
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function clampText(val: string, maxLen = 120): string {
  return val.slice(0, maxLen);
}

/**
 * Persists inner-template page state across browser Refresh AND Back/Forward navigation
 * using sessionStorage + URL hash (#p=<pageId>).
 */
export function usePersistedTemplatePage<T extends string>(
  templateId: string,
  defaultPage: T,
  validPages: readonly T[]
): [T, (next: T) => void] {
  const storageKey = `th_inner_page_${templateId}`;

  const resolveInitial = (): T => {
    try {
      const hashMatch = window.location.hash.match(/p=([a-z0-9-]+)/i);
      if (hashMatch && (validPages as readonly string[]).includes(hashMatch[1])) {
        return hashMatch[1] as T;
      }
      const saved = sessionStorage.getItem(storageKey);
      if (saved && (validPages as readonly string[]).includes(saved)) {
        return saved as T;
      }
    } catch {
      // ignore storage errors
    }
    return defaultPage;
  };

  const [page, setPage] = useState<T>(resolveInitial);

  useEffect(() => {
    const onHashOrPop = () => {
      try {
        const hashMatch = window.location.hash.match(/p=([a-z0-9-]+)/i);
        if (hashMatch && (validPages as readonly string[]).includes(hashMatch[1])) {
          setPage(hashMatch[1] as T);
        } else if (!window.location.hash) {
          setPage(defaultPage);
        }
      } catch {
        // ignore
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, [defaultPage, validPages]);

  const setPersistedPage = (next: T) => {
    setPage(next);
    try {
      sessionStorage.setItem(storageKey, next);
      const nextHash = `#p=${next}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
    } catch {
      // ignore history errors
    }
  };

  return [page, setPersistedPage];
}
