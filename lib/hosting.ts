/**
 * JEDINÝ zdroj pravdy pro délku hostingu jednotlivých balíčků.
 * [DOPLNIT] Petr musí doplnit skutečné hodnoty (např. '1 rok', '2 roky', '3 roky').
 * Hodnoty se propisují do ceníku, FAQ, JSON-LD (schema.org) i og/twitter popisů.
 */
export const HOSTING = {
  basic: '[DOPLNIT] let',
  standard: '[DOPLNIT] let',
  premium: '[DOPLNIT] let',
} as const;

/** [DOPLNIT] Co se stane s albem po skončení hostingu (prodloužení, cena, export fotek…). */
export const HOSTING_AFTER_END =
  '[DOPLNIT: co se stane po skončení hostingu — např. upozornění předem, možnost prodloužení a jeho cena, možnost stažení fotek, smazání dat po X dnech].';

export const HOSTING_SUMMARY = `hosting v ceně: BASIC ${HOSTING.basic}, STANDARD ${HOSTING.standard}, PREMIUM ${HOSTING.premium}`;

/** Údaje o prodávajícím — [DOPLNIT] */
export const SELLER = {
  name: '[DOPLNIT: jméno a příjmení / název firmy]',
  ico: '[DOPLNIT: IČO]',
  address: '[DOPLNIT: sídlo / místo podnikání]',
  email: 'info@dneszitranavzdy.cz',
  phone: '+420 732 579 117',
} as const;

/** Poznámka k ceně / DPH — [DOPLNIT] */
export const PRICE_NOTE = 'Konečná cena [DOPLNIT: včetně DPH / nejsem plátce DPH].';
