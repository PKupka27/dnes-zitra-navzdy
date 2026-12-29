'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChamferFrame, FloralCorners, Monogram, NOISE_URI, ReliefLayer, WaxSeal } from './art';
import { Wardrobe, WARDROBE_CARD_STYLE } from './Wardrobe';
import './pozvanka.css';

/** Údaje na pozvánce (HTML šablona). */
export type InvitationContent = {
  monogram: [string, string];
  intro: string[];
  name1: string;
  name2: string;
  day: string;
  date: [string, string, string];
  time: string;
  place: string;
  address?: string;
  closing: string;
};

/**
 * Obsah karty: buď HTML šablona, nebo jeden nahraný obrázek pozvánky (např. od grafika páru).
 * Obálka s pečetí je v obou případech stejná.
 */
export type InvitationCardSource =
  | { kind: 'template'; content: InvitationContent }
  | { kind: 'image'; src: string; alt: string };

export type InvitationVariant = 'envelope' | 'wardrobe';

export type EnvelopeColor = { id: string; name: string; color: string };

export const ENVELOPE_COLORS: EnvelopeColor[] = [
  { id: 'salvej', name: 'Šalvějová', color: '#a9b596' },
  { id: 'pudrova', name: 'Pudrová růžová', color: '#d8b4b0' },
  { id: 'navy', name: 'Námořnická modrá', color: '#3f4d68' },
  { id: 'slonova', name: 'Slonová kost', color: '#e6dcc8' },
  { id: 'terakota', name: 'Terakota', color: '#bd7a5c' },
  { id: 'levandule', name: 'Levandulová', color: '#b3a8c6' },
];

const OPEN_MS = 4600;

function TemplateCard({ c, flowers }: { c: InvitationContent; flowers: boolean }) {
  return (
    <>
      {flowers && <FloralCorners />}
      <ChamferFrame />
      <div className="pu-card-body">
        <p className="pu-greeting">Pozvánka na svatbu</p>
        <p className="pu-names">
          <span className="pu-name">{c.name1}</span>
          <span className="pu-name pu-name-second"><span className="pu-amp">&amp;</span>{c.name2}</span>
        </p>
        <p className="pu-intro">
          {c.intro.map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </p>

        <div className="pu-venue">
          <span className="pu-dot" aria-hidden="true" />
          <p className="pu-place">{c.place}</p>
          {c.address && <p className="pu-address">{c.address}</p>}
        </div>

        <div className="pu-when">
          <span className="pu-date-number">{c.date[0]}</span>
          <div className="pu-date-details">
            <p className="pu-date">{c.date[1]} {c.date[2]}</p>
            <p className="pu-day">{c.day}</p>
            <p className="pu-time">{c.time}</p>
          </div>
        </div>

        <div className="pu-signature">
          <span className="pu-rule" />
          <Monogram initials={c.monogram} />
          <span className="pu-rule" />
        </div>
        <p className="pu-closing">{c.closing}</p>
      </div>
    </>
  );
}

export function AnimatedInvitation({
  card,
  rsvpHref,
  variant = 'envelope',
}: {
  card: InvitationCardSource;
  rsvpHref: string;
  variant?: InvitationVariant;
}) {
  const wardrobe = variant === 'wardrobe';
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [flowers, setFlowers] = useState(true);
  const [colorId, setColorId] = useState(ENVELOPE_COLORS[0].id);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const color = ENVELOPE_COLORS.find((c) => c.id === colorId) ?? ENVELOPE_COLORS[0];

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const openEnvelope = () => {
    if (open) return;
    setOpen(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timer.current = setTimeout(() => setRevealed(true), reduced ? 0 : wardrobe ? 2900 : OPEN_MS);
  };

  const closeEnvelope = () => {
    if (timer.current) clearTimeout(timer.current);
    setRevealed(false);
    setOpen(false);
  };

  const cardLabel =
    card.kind === 'image'
      ? card.alt
      : `Svatební pozvánka: ${card.content.name1} a ${card.content.name2}, ${card.content.date.join(' ')}, ${card.content.place}`;

  return (
    <div>
      <div
        className={wardrobe ? "pu-scene pu-scene-wardrobe" : "pu-scene"}
        data-open={open ? 'true' : 'false'}
        style={{ '--env': color.color, '--pu-noise': NOISE_URI } as CSSProperties}
      >
        <div className="pu-card-wrap" style={wardrobe ? WARDROBE_CARD_STYLE : undefined}>
          <div className="pu-card" data-flowers={card.kind === 'template' && flowers ? 'true' : 'false'} role="img" aria-label={cardLabel} aria-hidden={!open}>
            {card.kind === 'image' ? (
              <img className="pu-card-img" src={card.src} alt="" />
            ) : (
              <TemplateCard c={card.content} flowers={flowers} />
            )}
          </div>
        </div>

        {wardrobe ? (
          <Wardrobe open={open} onOpen={openEnvelope} />
        ) : (
          <>
        <div className="pu-panel pu-panel-left" aria-hidden="true">
          <ReliefLayer id="pu-relief-l" side="left" />
        </div>
        <div className="pu-panel pu-panel-right" aria-hidden="true">
          <ReliefLayer id="pu-relief-r" side="right" />
        </div>

        <button
          type="button"
          className="pu-seal"
          onClick={openEnvelope}
          aria-expanded={open}
          aria-label="Otevřít obálku s pozvánkou"
          tabIndex={open ? -1 : 0}
        >
          <WaxSeal />
        </button>
        <p className="pu-hint" aria-hidden="true">
          <span>Klepněte na pečeť</span>
        </p>
          </>
        )}
      </div>


      {wardrobe && !open && <p className="pu-w-hint" aria-hidden="true">Klepněte na klíček</p>}

      {card.kind === 'template' && (
        <div className="mt-5 text-center">
          <div className="pu-switch" role="group" aria-label="Výzdoba pozvánky">
            <button type="button" aria-pressed={flowers} onClick={() => setFlowers(true)}>S květinami</button>
            <button type="button" aria-pressed={!flowers} onClick={() => setFlowers(false)}>Bez květin</button>
          </div>
        </div>
      )}

      {!wardrobe && (
      <div className="mt-6 text-center">
        <p className="text-sm text-[#5b5044] mb-3" id="pu-palette-label">Barva obálky</p>
        <div className="pu-palette" role="radiogroup" aria-labelledby="pu-palette-label">
          {ENVELOPE_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={c.id === color.id}
              aria-label={c.name}
              title={c.name}
              className="pu-swatch"
              style={{ background: c.color }}
              onClick={() => setColorId(c.id)}
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-[#7a6e60]">{color.name}</p>
      </div>

      )}

      <div
        className={`mt-8 flex flex-col items-center gap-3 transition-opacity duration-700 ${
          revealed ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!revealed}
        hidden={!revealed}
      >
        <a
          href={rsvpHref}
          tabIndex={revealed ? 0 : -1}
          className="rounded-full bg-[#7a5a2e] px-8 py-3 text-sm font-medium text-white hover:bg-[#624722] transition-colors"
        >
          Potvrdit účast
        </a>
        <a
          href="https://dneszitranavzdy.cz/#kontakt"
          tabIndex={revealed ? 0 : -1}
          className="text-sm text-[#6b4a2a] underline underline-offset-4 hover:text-[#4a3218]"
        >
          Chci takovou pozvánku na svou svatbu
        </a>
        <button
          type="button"
          onClick={closeEnvelope}
          tabIndex={revealed ? 0 : -1}
          className="mt-1 text-xs text-[#7a6e60] underline underline-offset-4"
        >
          {wardrobe ? 'Zavřít skříň a pustit znovu' : 'Zavřít obálku a pustit znovu'}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">{revealed ? (wardrobe ? 'Skříň je otevřená, pozvánka je vidět.' : 'Obálka je otevřená, pozvánka je vidět.') : ''}</p>
    </div>
  );
}
