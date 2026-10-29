/**
 * Šablony alba pro formulář poptávky a odkazy na ukázky.
 *
 * Zdroj pravdy je `src/themes/catalog.ts` v repozitáři wedding-project (TEMPLATES) a `AlbumTemplates.IDS`
 * ve wedding-be – id, názvy a demo cesty zde musí zůstat shodné (při přidání šablony upravit na všech třech místech).
 * Demo = ukázkové album se schválenými fotkami na dneszitranavzdy.cz/album… (obsluhuje album app).
 */
/** Dema běží přes hlavní doménu (neznámé cesty přeposílá next.config.ts na album app). */
export const ALBUM_APP_URL = 'https://dneszitranavzdy.cz';

/** Přehled všech ukázek (výchozí šablona). */
export const ALBUM_DEMO_URL = `${ALBUM_APP_URL}/album`;

export interface AlbumTemplate {
  id: string;
  label: string;
  description: string;
  /** Cesta dema na dneszitranavzdy.cz/album… (obsluhuje album app). */
  demo: string;
}

export const ALBUM_TEMPLATES: AlbumTemplate[] = [
  { id: 'tm-svetlo', label: 'Světlo', description: 'Vzdušné, světlé, velké fotky', demo: '/album?t=tm-svetlo' },
  { id: 'tm-zlato', label: 'Zlato', description: 'Tmavé pozadí se zlatými akcenty', demo: '/album?t=tm-zlato' },
  { id: 'tm-louka', label: 'Louka', description: 'Přírodní tóny, pravidelná mřížka', demo: '/album?t=tm-louka' },
  { id: 'klasicky', label: 'Klasický', description: 'Elegantní klasika', demo: '/album?t=klasicky' },
  { id: 'moderni', label: 'Moderní', description: 'Čisté linie, výrazná typografie', demo: '/album?t=moderni' },
  { id: 'romanticke', label: 'Romantické', description: 'Jemné růžové tóny', demo: '/album?t=romanticke' },
  { id: 'kniha', label: 'Kniha', description: 'Listování jako ve fotoknize', demo: '/album?t=kniha' },
  { id: 'kniha-2', label: 'Kniha tmavá', description: 'Fotokniha v tmavém provedení', demo: '/album?t=kniha-2' },
  { id: 'kniha-3', label: 'Zápisník', description: 'Ručně psaný zápisník', demo: '/album?t=kniha-3' },
  { id: 'casova-osa', label: 'Časová osa', description: 'Den chronologicky', demo: '/album?t=casova-osa' },
  { id: 'casova-osa-2', label: 'Časová osa 2', description: 'Časová osa – varianta 2', demo: '/album?t=casova-osa-2' },
  { id: 'casova-osa-3', label: 'Časová osa 3', description: 'Časová osa – varianta 3', demo: '/album?t=casova-osa-3' },
  { id: 'editorial', label: 'Editorial', description: 'Jako časopis', demo: '/album?t=editorial' },
  { id: 'prani', label: 'Přání', description: 'Fotky s přáními hostů', demo: '/album?t=prani' },
  { id: 'hostovnicek', label: 'Vzkazník', description: 'Kartičky se vzkazy', demo: '/album?t=hostovnicek' },
  { id: 'redlichovi-klasicky', label: 'Klasický II', description: 'Klasika s velkými fotkami', demo: '/album/r50' },
  { id: 'redlichovi-editorial', label: 'Editorial II', description: 'Časopisecký styl', demo: '/album/r200' },
  { id: 'redlichovi-casova-osa', label: 'Časová osa II', description: 'Chronologický příběh dne', demo: '/album/r100' },
];

/** Hodnota „Poraďte mi“ ve výběru šablony (shodná s BE). */
export const TEMPLATE_ADVICE = 'poradte';

export function findTemplate(id: string | null | undefined): AlbumTemplate | undefined {
  return ALBUM_TEMPLATES.find((t) => t.id === id);
}

export function templateDemoUrl(id: string | null | undefined): string {
  const t = findTemplate(id);
  return t ? `${ALBUM_APP_URL}${t.demo}` : ALBUM_DEMO_URL;
}
