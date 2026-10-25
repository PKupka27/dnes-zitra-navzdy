'use client';

import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, Phone } from 'lucide-react';

type FormState = 'idle' | 'loading' | 'success' | 'error';

interface FormData {
  plan: string;
  coupleNames: string;
  email: string;
  weddingDate: string;
  message: string;
}

const inputBase =
  'w-full bg-cream border border-charcoal/15 rounded-sm px-4 py-3 text-charcoal text-sm placeholder-charcoal/30 focus:outline-none focus:border-wine focus:ring-1 focus:ring-wine/25 transition-colors duration-200';

const labelBase = 'block text-xs font-medium text-charcoal/55 uppercase tracking-wide mb-1.5';

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [consent, setConsent] = useState(false);
  const [data, setData] = useState<FormData>({
    plan: 'standard',
    coupleNames: '',
    email: '',
    weddingDate: '',
    message: '',
  });

  const isDotaz = data.plan === 'dotaz';

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;
    setFormState('loading');

    try {
      const res = await fetch('https://api.dneszitranavzdy.cz/api/contact-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Server error');
      setFormState('success');
    } catch {
      setFormState('error');
    }
  };

  if (formState === 'success') {
    return (
      <section
        id="kontakt"
        aria-live="polite"
        className="py-24 px-6 bg-champagne-light"
      >
        <div className="max-w-xl mx-auto text-center">
          <CheckCircle2
            className="w-16 h-16 text-wine mx-auto mb-6"
            aria-hidden="true"
          />
          <h2 className="font-serif text-3xl text-charcoal mb-4">
            Zpráva odeslána!
          </h2>
          <p className="text-charcoal/60 text-base leading-relaxed max-w-md mx-auto">
            Děkujeme za zájem o Živou fotoknihu. Ozveme se vám do 24 hodin na váš
            email s dalšími kroky. Těšíme se na spolupráci!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="kontakt"
      aria-labelledby="contact-heading"
      className="py-24 px-6 bg-champagne-light"
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">
            Objednávka
          </p>
          <h2
            id="contact-heading"
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal mb-4"
          >
            {isDotaz ? (
              <>Máte <em className="italic text-wine">otázku?</em></>
            ) : (
              <>Objednejte si svatební album a začněte{' '}<em className="italic text-wine">svůj příběh dnes</em></>
            )}
          </h2>
          <p className="text-charcoal/55 text-base max-w-lg mx-auto">
            {isDotaz
              ? 'Napište nám — rádi odpovíme na cokoliv ohledně živé fotoknihy.'
              : 'Napište nám a do 24 hodin se ozveme s dalším postupem. Bez závazků, bez zbytečných kroků.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 text-sm text-charcoal/60">
            <a
              href="mailto:info@dneszitranavzdy.cz"
              className="flex items-center gap-2 hover:text-wine transition-colors duration-200"
            >
              <Mail className="w-4 h-4 text-wine" aria-hidden="true" />
              info@dneszitranavzdy.cz
            </a>
            <span className="hidden sm:block text-charcoal/25">·</span>
            <a
              href="tel:+420732579117"
              className="flex items-center gap-2 hover:text-wine transition-colors duration-200"
            >
              <Phone className="w-4 h-4 text-wine" aria-hidden="true" />
              732 579 117
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-label="Kontaktní formulář pro objednávku živé digitální fotoknihy"
          className="bg-cream rounded-2xl p-8 md:p-10 shadow-sm border border-wine/10 space-y-6"
        >
          {/* Plan / intent selector */}
          <div>
            <label htmlFor="plan" className={labelBase}>
              Záměr
            </label>
            <select
              id="plan"
              name="plan"
              value={data.plan}
              onChange={handleChange}
              className={inputBase}
              aria-label="Vyberte plán nebo typ dotazu"
            >
              <option value="basic">Objednávka — BASIC (1 490 Kč)</option>
              <option value="standard">Objednávka — STANDARD (2 490 Kč)</option>
              <option value="premium">Objednávka — PREMIUM (4 990 Kč)</option>
              <option value="dotaz">Mám dotaz</option>
            </select>
          </div>

          {/* Name */}
          <div>
            <label htmlFor="coupleNames" className={labelBase}>
              {isDotaz ? 'Jméno' : 'Jméno novomanželů'}{' '}
              <span className="text-wine" aria-hidden="true">*</span>
            </label>
            <input
              id="coupleNames"
              name="coupleNames"
              type="text"
              required
              autoComplete="name"
              value={data.coupleNames}
              onChange={handleChange}
              placeholder={isDotaz ? 'Vaše jméno' : 'Jana & Tomáš Novákovi'}
              className={inputBase}
              aria-required="true"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelBase}>
              Email{' '}
              <span className="text-wine" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={data.email}
              onChange={handleChange}
              placeholder="jana@priklad.cz"
              className={inputBase}
              aria-required="true"
            />
          </div>

          {/* Wedding date — skryté pro dotaz */}
          {!isDotaz && <div>
            <label htmlFor="weddingDate" className={labelBase}>
              Datum svatby
            </label>
            <input
              id="weddingDate"
              name="weddingDate"
              type="date"
              value={data.weddingDate}
              onChange={handleChange}
              className={inputBase}
              aria-label="Datum vaší svatby (nepovinné)"
            />
          </div>}

          {/* Message */}
          <div>
            <label htmlFor="message" className={labelBase}>
              {isDotaz ? 'Váš dotaz' : 'Zpráva / odkaz na fotky'}
            </label>
            <textarea
              id="message"
              name="message"
              value={data.message}
              onChange={handleChange}
              rows={4}
              placeholder={isDotaz ? 'Na co se chcete zeptat?' : 'Odkaz na Google Drive s fotkami, styl který se vám líbí, nebo cokoliv dalšího co chcete sdělit...'}
              className={`${inputBase} resize-none`}
              aria-label="Vaše zpráva nebo odkaz na fotky (nepovinné)"
            />
          </div>

          {/* Consent */}
          <div className="flex items-start gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 accent-wine"
              aria-required="true"
            />
            <label htmlFor="consent" className="text-xs text-charcoal/60 leading-relaxed">
              Beru na vědomí zpracování osobních údajů za účelem vyřízení poptávky dle{' '}
              <a href="/ochrana-osobnich-udaju" target="_blank" className="text-wine underline underline-offset-2">
                zásad ochrany osobních údajů
              </a>{' '}
              a souhlasím s{' '}
              <a href="/obchodni-podminky" target="_blank" className="text-wine underline underline-offset-2">
                obchodními podmínkami
              </a>
              . <span className="text-wine" aria-hidden="true">*</span>
            </label>
          </div>

          {/* Error state */}
          {formState === 'error' && (
            <div
              role="alert"
              className="flex items-start gap-2 text-red-700 text-sm bg-red-50 border border-red-200 p-3 rounded-sm"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Nepodařilo se odeslat zprávu. Zkuste to prosím znovu nebo nás kontaktujte
                přímo.
              </span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={formState === 'loading' || !consent}
            aria-label={isDotaz ? 'Odeslat dotaz' : 'Odeslat nezávaznou poptávku na živou digitální fotoknihu'}
            className="w-full inline-flex items-center justify-center gap-2 bg-charcoal text-cream py-4 px-8 text-sm font-medium tracking-wide hover:bg-wine transition-colors duration-300 rounded-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {formState === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                Odesílám...
              </>
            ) : (
              <>
                {isDotaz ? 'Odeslat dotaz' : 'Nezávazná poptávka'}
                <Send className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>

          <p className="text-center text-xs text-charcoal/35">
            Odpovídáme do 24 hodin.
          </p>
        </form>
      </div>
    </section>
  );
}
