'use client';

import { useEffect, useState } from 'react';

const COOKIE_KEY = 'pw_cookie_consent';
const OPEN_EVENT = 'pw:open-cookie-banner';

export function triggerCookieBanner(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_EVENT));
  }
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onOpen = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, onOpen);

    let timer: number | undefined;
    try {
      const saved = window.localStorage.getItem(COOKIE_KEY);
      if (!saved) {
        timer = window.setTimeout(() => setVisible(true), 450);
      }
    } catch {
      timer = window.setTimeout(() => setVisible(true), 450);
    }

    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  const handleChoice = (choice: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(COOKIE_KEY, choice);
    } catch {
      // ignore storage restrictions
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed right-6 bottom-6 left-6 z-[10000] max-w-[400px] rounded-[7px] border border-white/10 bg-[#161616] p-6 text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] md:left-auto"
    >
      <h3 className="text-lg font-bold leading-snug text-white">This website uses cookies.</h3>
      <p className="mt-2 text-xs leading-relaxed text-[#a9a9a9]">
        We use cookies to analyze website traffic and optimize your website experience. By accepting
        our use of cookies, your data will be aggregated with all other user data.
      </p>
      <div className="mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={() => handleChoice('declined')}
          className="flex-1 border border-[#5e5e5e] bg-transparent px-4 py-2.5 text-xs font-bold uppercase tracking-[0.063em] text-white transition-colors hover:border-white"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="flex-1 bg-[#02537e] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.063em] text-white transition-colors hover:bg-[#036ca2]"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
