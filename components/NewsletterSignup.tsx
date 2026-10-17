'use client';

import { useState } from 'react';

type State = 'idle' | 'loading' | 'ok' | 'error';

/** Backend newsletteru běží ve wedding-be (Spring Boot na Elastic Beanstalk). */
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.dneszitranavzdy.cz';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<State>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState('loading');
    try {
      const res = await fetch(`${API_URL}/api/newsletter/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, consent, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? 'Přihlášení se nepodařilo.');
      setState('ok');
      setMessage('Hotovo! Poslali jsme vám e-mail — potvrďte prosím odběr kliknutím na odkaz.');
      setEmail('');
    } catch (err) {
      setState('error');
      setMessage(err instanceof Error ? err.message : 'Přihlášení se nepodařilo.');
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md" aria-label="Přihlášení k odběru novinek" noValidate>
      <p className="font-serif text-cream text-lg mb-1">Páteční novinky</p>
      <p className="text-sm text-cream/50 mb-3">Inspirace a tipy pro svatební vzpomínky, jednou týdně v pátek.</p>
      <div className="flex flex-col sm:flex-row gap-2">
        <label htmlFor="newsletter-email" className="sr-only">E-mail</label>
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          placeholder="vas@email.cz"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded-full bg-cream/10 border border-cream/20 px-4 py-2.5 text-sm text-cream placeholder:text-cream/35 focus:outline-none focus:border-gold"
        />
        {/* honeypot */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          name="website"
        />
        <button
          type="submit"
          disabled={state === 'loading' || !consent || !email}
          className="rounded-full bg-wine hover:bg-wine-light disabled:opacity-50 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
        >
          {state === 'loading' ? 'Odesílám…' : 'Odebírat'}
        </button>
      </div>
      <label className="mt-3 flex items-start gap-2 text-xs text-cream/45">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" required />
        <span>
          Souhlasím se zasíláním novinek Dnes. Zítra. Navždy. na uvedený e-mail. Souhlas mohu kdykoli odvolat odkazem v
          každém e-mailu.
        </span>
      </label>
      {message && (
        <p role="status" className={`mt-3 text-sm ${state === 'ok' ? 'text-gold' : 'text-wine-light'}`}>
          {message}
        </p>
      )}
    </form>
  );
}
