import { randomBytes } from 'crypto';
export const newToken = () => randomBytes(24).toString('base64url');
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Text souhlasu ukládaný k odběrateli (GDPR čl. 7 — prokazatelnost souhlasu). Shodný s textem ve formuláři. */
export const CONSENT_TEXT =
  'Souhlasím se zasíláním novinek Dnes. Zítra. Navždy. na uvedený e-mail. Souhlas mohu kdykoli odvolat odkazem v každém e-mailu.';
