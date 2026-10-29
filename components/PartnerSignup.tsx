'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.dneszitranavzdy.cz';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBase =
  'w-full bg-cream border border-charcoal/15 rounded-sm px-4 py-3 text-charcoal text-sm placeholder-charcoal/30 focus:outline-none focus:border-wine focus:ring-1 focus:ring-wine/25 transition-colors duration-200';
const labelBase = 'block text-xs font-medium text-charcoal/55 uppercase tracking-wide mb-1.5';

type State = 'idle' | 'loading' | 'success' | 'error' | 'rate-limited';

/** Registrace partnera (fotograf / místo konání / jiné) → POST /api/partners. */
export default function PartnerSignup() {
  const [state, setState] = useState<State>('idle');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? '').trim();
    if (!get('name')) return setError('Vyplňte jméno nebo název.');
    if (!EMAIL_RE.test(get('email'))) return setError('Zadejte platný e-mail.');
    if (!consent) return setError('Potřebujeme váš souhlas se zpracováním údajů.');
    setError(null);
    setState('loading');
    try {
      const res = await fetch(`${API_URL}/api/partners`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: get('name'), email: get('email'), phone: get('phone'), web: get('web'),
          type: get('type') || 'fotograf', consent, extraNote: get('extraNote'),
        }),
      });
      if (res.status === 429) return setState('rate-limited');
      if (!res.ok) throw new Error(String(res.status));
      setState('success');
    } catch {
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <div className="text-center" aria-live="polite">
        <CheckCircle2 className="w-12 h-12 text-wine mx-auto mb-4" aria-hidden="true" />
        <h3 className="font-serif text-2xl text-charcoal mb-2">Děkujeme, registrace dorazila</h3>
        <p className="text-charcoal/60 text-sm max-w-md mx-auto leading-relaxed">
          Podíváme se na ni do pár dnů. Po schválení vám e-mailem pošleme váš slevový kód a krátký návod,
          jak ho předávat párům.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 text-left">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="p-name" className={labelBase}>Jméno / název <span className="text-wine" aria-hidden="true">*</span></label>
          <input id="p-name" name="name" required maxLength={120} autoComplete="name" className={inputBase} placeholder="Jan Novák / Zámek Lipno" />
        </div>
        <div>
          <label htmlFor="p-email" className={labelBase}>E-mail <span className="text-wine" aria-hidden="true">*</span></label>
          <input id="p-email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputBase} />
        </div>
        <div>
          <label htmlFor="p-phone" className={labelBase}>Telefon</label>
          <input id="p-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={inputBase} placeholder="nepovinné" />
        </div>
        <div>
          <label htmlFor="p-web" className={labelBase}>Web nebo Instagram</label>
          <input id="p-web" name="web" maxLength={300} className={inputBase} placeholder="https://… nebo @vasprofil" />
        </div>
      </div>
      <fieldset>
        <legend className={labelBase}>Jsem</legend>
        <div className="flex flex-wrap gap-4 text-sm text-charcoal">
          {[['fotograf', 'svatební fotograf'], ['misto', 'místo konání'], ['jine', 'něco jiného (koordinátor, salon…)']].map(([v, l]) => (
            <label key={v} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="type" value={v} defaultChecked={v === 'fotograf'} className="accent-wine" /> {l}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="p-extraNote">Nevyplňujte toto pole</label>
        <input id="p-extraNote" name="extraNote" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex items-start gap-3">
        <input id="p-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-wine" required />
        <label htmlFor="p-consent" className="text-xs text-charcoal/60 leading-relaxed">
          Souhlasím se zpracováním uvedených údajů za účelem partnerské spolupráce dle{' '}
          <a href="/ochrana-osobnich-udaju" target="_blank" className="text-wine underline underline-offset-2">zásad ochrany osobních údajů</a>.{' '}
          <span className="text-wine" aria-hidden="true">*</span>
        </label>
      </div>
      {(error || state === 'error' || state === 'rate-limited') && (
        <div role="alert" className="flex items-start gap-2 text-red-700 text-sm bg-red-50 border border-red-200 p-3 rounded-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {error ?? (state === 'rate-limited'
              ? 'Z vašeho připojení přišlo příliš mnoho registrací. Zkuste to za pár minut.'
              : 'Registraci se nepodařilo odeslat. Zkuste to prosím znovu nebo napište na info@dneszitranavzdy.cz.')}
          </span>
        </div>
      )}
      <button type="submit" disabled={state === 'loading' || !consent}
        className="w-full inline-flex items-center justify-center gap-2 bg-charcoal text-cream py-4 px-8 text-sm font-medium tracking-wide hover:bg-wine transition-colors duration-300 rounded-sm disabled:opacity-60 disabled:cursor-not-allowed">
        {state === 'loading' ? (<><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Odesílám…</>) : (<>Chci se zapojit <Send className="w-4 h-4" aria-hidden="true" /></>)}
      </button>
    </form>
  );
}
