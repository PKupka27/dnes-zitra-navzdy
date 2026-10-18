/**
 * JEDINÝ zdroj pravdy pro délku hostingu a údaje o prodávajícím.
 * Hodnoty se propisují do ceníku, FAQ, JSON-LD (schema.org), og/twitter popisů i právních stránek.
 */
export const HOSTING = {
  basic: '1 rok',
  standard: '2 roky',
  premium: '5 let',
} as const;

/** Cena prodloužení hostingu. */
export const HOSTING_EXTENSION = '490 Kč na dalších 5 let';

/** Co se stane s albem po skončení hostingu. */
export const HOSTING_AFTER_END =
  `30 dní před koncem hostingu vám pošleme upozornění e-mailem. Hosting můžete prodloužit (${HOSTING_EXTENSION}), nebo si stáhnout všechny fotky v ZIP archivu. Pokud hosting neprodloužíte, album se po skončení uzamkne a po 90 dnech jej i všechna data (fotky, vzkazy) trvale smažeme.`;

export const HOSTING_SUMMARY = `hosting v ceně: BASIC ${HOSTING.basic}, STANDARD ${HOSTING.standard}, PREMIUM ${HOSTING.premium}`;

/** Údaje o prodávajícím. */
export const SELLER = {
  name: 'Petr Kupka',
  ico: '17989027',
  address: 'Družstevní 641, 411 08 Štětí',
  email: 'info@dneszitranavzdy.cz',
  phone: '+420 732 579 117',
} as const;

/** Poznámka k ceně / DPH. */
export const PRICE_NOTE = 'Nejsem plátce DPH, uvedené ceny jsou konečné.';
