'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, Phone, ExternalLink } from 'lucide-react';
import { formatPrice, orderOptions } from '@/data/pricing';
import { ALBUM_TEMPLATES, TEMPLATE_ADVICE, findTemplate, templateDemoUrl } from '@/data/templates';

type FormState = 'idle' | 'loading' | 'success' | 'error' | 'rate-limited';
type Flow = '' | 'sam' | 'na-klic';
type ErrorKey = 'coupleNames' | 'email' | 'weddingDate' | 'flow' | 'photosLink';

interface FormData {
  plan: string;
  coupleNames: string;
  email: string;
  weddingDate: string;
  message: string;
  /** Způsob zpracování: sám / na klíč (jen u objednávky). */
  flow: Flow;
  /** Id šablony nebo „poradte“. */
  templateId: string;
  /** Odkaz na fotky (jen při „na klíč“). */
  photosLink: string;
  /** Slevový kód od fotografa / partnera (volitelné). */
  partnerCode: string;
  /** Honeypot – skryté pole (záměrně ne „web“/„e-mail“, aby ho nevyplnil automatický doplňovač), u lidí vždy prázdné. */
  extraNote: string;
}

type CodeInfo = {
  code: string; partnerName: string; discountPercent: number; discountedPrices: Record<string, number>;
  /** fotograf | misto | jine (starší BE pole nemá) */
  partnerType?: string;
  /** veřejný web / Instagram partnera, nebo null */
  partnerUrl?: string | null;
};

const PARTNER_KIND: Record<string, string> = { fotograf: 'Kód fotografa', misto: 'Kód místa konání' };
/** Jen http(s) odkazy (BE je už čistí, tady pro jistotu). */
const safeUrl = (u?: string | null) => (u && /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u : null);
type CodeCheck = { state: 'idle' | 'checking' | 'invalid' | 'error' } | { state: 'ok'; info: CodeInfo };

const ORDER_OPTIONS = orderOptions();
const PLAN_IDS: string[] = [...ORDER_OPTIONS.map((p) => p.id), 'dotaz'];

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.dneszitranavzdy.cz';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HTTP_URL_RE = /^https?:\/\/\S+$/i;

const inputBase =
  'w-full bg-cream border border-charcoal/15 rounded-sm px-4 py-3 text-charcoal text-sm placeholder-charcoal/30 focus:outline-none focus:border-wine focus:ring-1 focus:ring-wine/25 transition-colors duration-200';

const errorText = 'mt-1.5 text-xs text-red-700';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className={errorText}>
      {message}
    </p>
  );
}

const labelBase = 'block text-xs font-medium text-charcoal/55 uppercase tracking-wide mb-1.5';

/** Čte URL parametry a předává je formuláři (reaguje i na soft navigaci z ceníku). Nic nevykresluje. */
function UrlPrefill({ onPrefill }: { onPrefill: (params: URLSearchParams) => void }) {
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  useEffect(() => {
    if (query) onPrefill(new URLSearchParams(query));
  }, [query, onPrefill]);
  return null;
}

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [consent, setConsent] = useState(false);
  const [data, setData] = useState<FormData>({
    plan: 'standard',
    coupleNames: '',
    email: '',
    weddingDate: '',
    message: '',
    flow: '',
    templateId: TEMPLATE_ADVICE,
    photosLink: '',
    extraNote: '',
    partnerCode: '',
  });
  const [codeCheck, setCodeCheck] = useState<CodeCheck>({ state: 'idle' });
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});

  const isDotaz = data.plan === 'dotaz';
  const selectedTemplate = findTemplate(data.templateId);

  /** Předvyplnění z URL (?balicek=…&sablona=…&zpusob=…), např. z ceníku nebo z dema šablony. */
  const applyPrefill = useCallback((params: URLSearchParams) => {
    const plan = params.get('balicek') ?? params.get('plan');
    const template = params.get('sablona');
    const flow = params.get('zpusob');
    const kod = params.get('kod');
    setData((prev) => ({
      ...prev,
      plan: plan && PLAN_IDS.includes(plan) ? plan : prev.plan,
      templateId:
        template && (template === TEMPLATE_ADVICE || findTemplate(template)) ? template : prev.templateId,
      flow: flow === 'sam' || flow === 'na-klic' ? flow : prev.flow,
      partnerCode: kod ? kod.slice(0, 40) : prev.partnerCode,
    }));
  }, []);

  // Živé ověření slevového kódu (jen aktivní kódy), s krátkým zpožděním po psaní.
  useEffect(() => {
    const code = data.partnerCode.trim();
    if (!code) { setCodeCheck({ state: 'idle' }); return; }
    if (code.length < 3) { setCodeCheck({ state: 'invalid' }); return; }
    setCodeCheck({ state: 'checking' });
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`${API_URL}/api/partners/code/${encodeURIComponent(code)}`, { signal: ctrl.signal });
        if (res.status === 404) setCodeCheck({ state: 'invalid' });
        else if (!res.ok) setCodeCheck({ state: 'error' });
        else setCodeCheck({ state: 'ok', info: (await res.json()) as CodeInfo });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') setCodeCheck({ state: 'error' });
      }
    }, 450);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [data.partnerCode]);

  const selectedPlan = ORDER_OPTIONS.find((p) => p.id === data.plan);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = (): Partial<Record<ErrorKey, string>> => {
    const next: Partial<Record<ErrorKey, string>> = {};
    if (!data.coupleNames.trim()) next.coupleNames = isDotaz ? 'Vyplňte své jméno.' : 'Vyplňte jména novomanželů.';
    if (!EMAIL_RE.test(data.email.trim())) next.email = 'Zadejte platný e-mail, na který se vám ozveme.';
    if (!isDotaz) {
      if (!data.weddingDate) next.weddingDate = 'Vyplňte datum svatby (u objednávky ho potřebujeme).';
      if (!data.flow) next.flow = 'Vyberte, jak chcete album vytvořit.';
      if (data.flow === 'na-klic' && data.photosLink.trim() && !HTTP_URL_RE.test(data.photosLink.trim())) {
        next.photosLink = 'Odkaz musí začínat https:// (např. z Úschovny, WeTransferu nebo Google Drive).';
      }
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = (['coupleNames', 'email', 'weddingDate', 'flow', 'photosLink'] as ErrorKey[]).find((k) => found[k]);
      if (first) document.getElementById(first === 'flow' ? 'flow-sam' : first)?.focus();
      return;
    }

    setFormState('loading');

    // Odesílají se jen vyplněná pole; u dotazu žádná pole objednávky.
    const payload: Record<string, string> = {
      plan: data.plan,
      coupleNames: data.coupleNames.trim(),
      email: data.email.trim(),
      weddingDate: isDotaz ? '' : data.weddingDate,
      message: data.message,
      extraNote: data.extraNote,
    };
    if (!isDotaz) {
      payload.flow = data.flow;
      payload.templateId = data.templateId;
      if (data.flow === 'na-klic' && data.photosLink.trim()) payload.photosLink = data.photosLink.trim();
      if (data.partnerCode.trim()) payload.partnerCode = data.partnerCode.trim();
    }

    try {
      const res = await fetch(`${API_URL}/api/contact-inquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.status === 429) {
        setFormState('rate-limited');
        return;
      }
      if (!res.ok) throw new Error('Server error');
      setFormState('success');
    } catch {
      setFormState('error');
    }
  };

  // Po odeslání je potvrzení kratší než formulář – zobrazit ho od začátku sekce (pod pevnou hlavičkou).
  useEffect(() => {
    if (formState === 'success') {
      document.getElementById('kontakt')?.scrollIntoView({ block: 'start' });
    }
  }, [formState]);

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
          {isDotaz ? (
            <p className="text-charcoal/60 text-base leading-relaxed max-w-md mx-auto">
              Děkujeme za váš dotaz. Ozveme se vám do 24 hodin na váš email.
            </p>
          ) : (
            <>
              <p className="text-charcoal/60 text-base leading-relaxed max-w-md mx-auto mb-8">
                Děkujeme za zájem o Živou fotoknihu. Poptávka je nezávazná — ozveme se vám do 24 hodin na
                váš email.
              </p>
              <div className="text-left bg-cream rounded-2xl p-6 border border-wine/10 max-w-md mx-auto">
                <h3 className="font-serif text-xl text-charcoal mb-3">Co bude dál</h3>
                <ol className="space-y-3 text-sm text-charcoal/70 leading-relaxed list-decimal list-inside">
                  <li>Ozveme se vám, potvrdíme balíček, šablonu a termín a pošleme e-mailem fakturu. Zaplatíte ji bankovním převodem.</li>
                  {data.flow === 'sam' ? (
                    <li>
                      Po připsání platby vám založíme album a pošleme odkaz a PIN — fotky si do něj
                      nahrajete a seřadíte sami.
                    </li>
                  ) : (
                    <li>
                      Pošlete nám fotky (odkaz z Úschovny, WeTransferu nebo Google Drive
                      {data.photosLink.trim() ? ' — ten jste už vyplnili' : ', stačí odpovědět na náš email'}
                      ). Album sestavíme do 3 pracovních dnů od připsání platby a doručení fotek.
                      Přístup (PIN) vám předáme až po připsání platby.
                    </li>
                  )}
                  <li>Album vám před zveřejněním ukážeme ke schválení a pošleme odkaz ke sdílení.</li>
                </ol>
              </div>
            </>
          )}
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
      <Suspense fallback={null}>
        <UrlPrefill onPrefill={applyPrefill} />
      </Suspense>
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
          className="relative overflow-hidden bg-cream rounded-2xl p-8 md:p-10 shadow-sm border border-wine/10 space-y-6"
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
              <optgroup label="Digitální album">
                {ORDER_OPTIONS.filter((o) => ['basic', 'standard', 'premium'].includes(o.id)).map((o) => (
                  <option key={o.id} value={o.id}>
                    Objednávka — {o.label} ({formatPrice(o.price)})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Balíček album + pozvánky">
                {ORDER_OPTIONS.filter((o) => o.id.endsWith('-pozvanky')).map((o) => (
                  <option key={o.id} value={o.id}>
                    Objednávka — {o.label} ({formatPrice(o.price)})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Jen pozvánky">
                {ORDER_OPTIONS.filter((o) => o.id === 'web-pred-svatbou').map((o) => (
                  <option key={o.id} value={o.id}>
                    Objednávka — {o.label} ({formatPrice(o.price)})
                  </option>
                ))}
              </optgroup>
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
              aria-invalid={!!errors.coupleNames}
              aria-describedby={errors.coupleNames ? 'coupleNames-error' : undefined}
            />
            <FieldError id="coupleNames-error" message={errors.coupleNames} />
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
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            <FieldError id="email-error" message={errors.email} />
          </div>

          {/* Způsob vytvoření alba — jen u objednávky */}
          {!isDotaz && (
            <fieldset aria-describedby={errors.flow ? 'flow-error' : undefined}>
              <legend className={labelBase}>
                Jak chcete album vytvořit{' '}
                <span className="text-wine" aria-hidden="true">*</span>
              </legend>
              <div className="grid sm:grid-cols-2 gap-3">
                {(
                  [
                    {
                      value: 'sam',
                      title: 'Udělám si album sám',
                      text: 'Po připsání platby dostanete odkaz a PIN, fotky nahrajete a seřadíte sami.',
                    },
                    {
                      value: 'na-klic',
                      title: 'Pošlu fotky, vytvořte mi to',
                      text: 'Pošlete odkaz na fotky a album sestavíme my (na klíč).',
                    },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.value}
                    htmlFor={`flow-${opt.value}`}
                    className={`flex items-start gap-3 cursor-pointer rounded-sm border px-4 py-3 transition-colors duration-200 ${
                      data.flow === opt.value
                        ? 'border-wine bg-champagne-light'
                        : 'border-charcoal/15 bg-cream hover:border-wine/50'
                    }`}
                  >
                    <input
                      id={`flow-${opt.value}`}
                      type="radio"
                      name="flow"
                      value={opt.value}
                      checked={data.flow === opt.value}
                      onChange={handleChange}
                      className="mt-1 accent-wine"
                    />
                    <span>
                      <span className="block text-sm font-medium text-charcoal">{opt.title}</span>
                      <span className="block text-xs text-charcoal/55 mt-0.5 leading-relaxed">{opt.text}</span>
                    </span>
                  </label>
                ))}
              </div>
              <FieldError id="flow-error" message={errors.flow} />
            </fieldset>
          )}

          {/* Šablona — jen u objednávky */}
          {!isDotaz && (
            <div>
              <label htmlFor="templateId" className={labelBase}>
                Šablona alba
              </label>
              <select
                id="templateId"
                name="templateId"
                value={data.templateId}
                onChange={handleChange}
                className={inputBase}
              >
                <option value={TEMPLATE_ADVICE}>Poraďte mi</option>
                {ALBUM_TEMPLATES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label} — {t.description}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-charcoal/50">
                <a
                  href={templateDemoUrl(data.templateId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-wine underline underline-offset-2 hover:text-wine/70 transition-colors"
                >
                  {selectedTemplate ? `Prohlédnout ukázku šablony ${selectedTemplate.label}` : 'Prohlédnout ukázky šablon'}
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </p>
            </div>
          )}

          {/* Wedding date — skryté pro dotaz */}
          {!isDotaz && <div>
            <label htmlFor="weddingDate" className={labelBase}>
              Datum svatby{' '}
              <span className="text-wine" aria-hidden="true">*</span>
            </label>
            <input
              id="weddingDate"
              name="weddingDate"
              type="date"
              required
              value={data.weddingDate}
              onChange={handleChange}
              className={inputBase}
              aria-required="true"
              aria-invalid={!!errors.weddingDate}
              aria-describedby={errors.weddingDate ? 'weddingDate-error' : undefined}
            />
            <FieldError id="weddingDate-error" message={errors.weddingDate} />
          </div>}

          {/* Odkaz na fotky — jen při „na klíč“ */}
          {!isDotaz && data.flow === 'na-klic' && (
            <div>
              <label htmlFor="photosLink" className={labelBase}>
                Odkaz na fotky
              </label>
              <input
                id="photosLink"
                name="photosLink"
                type="url"
                inputMode="url"
                autoComplete="off"
                maxLength={500}
                value={data.photosLink}
                onChange={handleChange}
                placeholder="https://www.uschovna.cz/…"
                className={inputBase}
                aria-label="Odkaz na fotky (WeTransfer, Úschovna, Google Drive, zip) — nepovinné"
                aria-invalid={!!errors.photosLink}
                aria-describedby={errors.photosLink ? 'photosLink-error' : 'photosLink-hint'}
              />
              <p id="photosLink-hint" className="mt-1.5 text-xs text-charcoal/50">
                WeTransfer, Úschovna, Google Drive nebo zip — nepovinné, můžete poslat i později.
              </p>
              <FieldError id="photosLink-error" message={errors.photosLink} />
            </div>
          )}

          {/* Slevový kód od fotografa — jen u objednávky */}
          {!isDotaz && (
            <div>
              <label htmlFor="partnerCode" className={labelBase}>
                Slevový kód od fotografa
              </label>
              <input
                id="partnerCode"
                name="partnerCode"
                type="text"
                autoComplete="off"
                autoCapitalize="characters"
                maxLength={40}
                value={data.partnerCode}
                onChange={handleChange}
                placeholder="např. NOVAK10"
                className={`${inputBase} uppercase`}
                aria-describedby="partnerCode-status"
                aria-invalid={codeCheck.state === 'invalid'}
              />
              <p id="partnerCode-status" aria-live="polite" className="mt-1.5 text-xs">
                {codeCheck.state === 'idle' && (
                  <span className="text-charcoal/50">Nepovinné. Kód vám mohl dát fotograf nebo místo konání svatby.</span>
                )}
                {codeCheck.state === 'checking' && <span className="text-charcoal/50">Ověřuji kód…</span>}
                {codeCheck.state === 'invalid' && (
                  <span className="text-red-700">Tento kód neznáme nebo už neplatí. Zkontrolujte ho, případně pole nechte prázdné.</span>
                )}
                {codeCheck.state === 'error' && (
                  <span className="text-charcoal/50">Kód teď nejde ověřit, ale klidně poptávku odešlete, zkontrolujeme ho ručně.</span>
                )}
                {codeCheck.state === 'ok' && (
                  <span className="text-wine">
                    {PARTNER_KIND[codeCheck.info.partnerType ?? ''] ?? 'Kód partnera'}{' '}
                    {safeUrl(codeCheck.info.partnerUrl) ? (
                      <a href={safeUrl(codeCheck.info.partnerUrl)!} target="_blank" rel="noopener noreferrer nofollow"
                        className="font-medium underline underline-offset-2 hover:text-wine/70">{codeCheck.info.partnerName}</a>
                    ) : (
                      <span className="font-medium">{codeCheck.info.partnerName}</span>
                    )}{' '}
                    – sleva {codeCheck.info.discountPercent} %
                    {selectedPlan && codeCheck.info.discountedPrices[selectedPlan.id] !== undefined && (
                      <>
                        {' '}— {selectedPlan.label}:{' '}
                        <s className="text-charcoal/40">{formatPrice(selectedPlan.price)}</s>{' '}
                        <strong>{formatPrice(codeCheck.info.discountedPrices[selectedPlan.id])}</strong>
                      </>
                    )}
                  </span>
                )}
              </p>
            </div>
          )}

          {/* Message */}
          <div>
            <label htmlFor="message" className={labelBase}>
              {isDotaz ? 'Váš dotaz' : 'Zpráva'}
            </label>
            <textarea
              id="message"
              name="message"
              value={data.message}
              onChange={handleChange}
              rows={4}
              maxLength={1000}
              placeholder={isDotaz ? 'Na co se chcete zeptat?' : 'Styl, který se vám líbí, přání k albu, nebo cokoliv dalšího, co chcete sdělit...'}
              className={`${inputBase} resize-none`}
              aria-label="Vaše zpráva (nepovinné)"
            />
          </div>

          {/* Honeypot — skryté pole proti botům, lidé ho nevidí ani nevyplňují */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="extraNote">Nevyplňujte toto pole</label>
            <input
              id="extraNote"
              name="extraNote"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={data.extraNote}
              onChange={handleChange}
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

          {formState === 'rate-limited' && (
            <div
              role="alert"
              className="flex items-start gap-2 text-red-700 text-sm bg-red-50 border border-red-200 p-3 rounded-sm"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Z vašeho připojení přišlo příliš mnoho zpráv. Zkuste to prosím za pár minut nebo nám
                napište na info@dneszitranavzdy.cz.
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
