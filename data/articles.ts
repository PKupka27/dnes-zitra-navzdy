import { PRICING_PLANS, formatPrice } from '@/data/pricing';
import { HOSTING, HOSTING_EXTENSION } from '@/lib/hosting';
import { stripLinks } from '@/lib/seo';

/**
 * Obsah článků v sekci /clanky (statická data, bez MDX).
 * Fakta o službě (ceny, hosting, funkce) pocházejí z data/pricing.ts a lib/hosting.ts;
 * funkce označené na webu jako „připravujeme“ se zde nikdy neslibují jako spuštěné.
 *
 * Odkazy v textu se zapisují jako [text odkazu](/cesta) a vykresluje je components/RichText.tsx.
 */
export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  /** Odrážkový seznam za odstavci sekce. */
  list?: string[];
  /** Odstavce za seznamem. */
  after?: string[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  /** Nadpis H1. */
  title: string;
  /** <title> stránky (max. 60 znaků). */
  metaTitle: string;
  /** Meta description (max. 160 znaků). */
  description: string;
  /** Stručná odpověď (2–3 věty) nad textem. */
  answer: string;
  sections: ArticleSection[];
  faq: ArticleFaq[];
  datePublished: string;
  dateModified: string;
}

const [basic, standard, premium] = PRICING_PLANS;

export const ARTICLES: Article[] = [
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'digitalni-svatebni-album-co-to-je-a-kolik-stoji',
    title: 'Digitální svatební album: co to je a kolik stojí',
    metaTitle: 'Digitální svatební album: co to je a kolik stojí',
    description: `Co je digitální svatební album, co v něm najdete a kolik stojí: ${formatPrice(basic.price)}, ${formatPrice(standard.price)} nebo ${formatPrice(premium.price)} jednorázově, včetně hostingu.`,
    answer: `Digitální svatební album je online galerie svatebních fotek, kterou otevřete přes jeden odkaz v mobilu i v počítači, bez instalace aplikace. U Živé fotoknihy stojí ${formatPrice(basic.price)} (BASIC), ${formatPrice(standard.price)} (STANDARD) nebo ${formatPrice(premium.price)} (PREMIUM). Cena je jednorázová a zahrnuje hosting na ${HOSTING.basic}, ${HOSTING.standard} nebo ${HOSTING.premium}.`,
    sections: [
      {
        heading: 'Co je digitální svatební album',
        paragraphs: [
          'Digitální svatební album je webová stránka, na které jsou vaše svatební fotky uspořádané tak, aby se v nich dobře listovalo. Místo těžké knihy dostanete odkaz. Kdokoli, komu ho pošlete, album otevře v prohlížeči telefonu, tabletu nebo počítače. Nemusí si nic stahovat ani zakládat účet.',
          'Od obyčejné sdílené složky s fotkami se album liší tím, že je sestavené. Fotky jsou rozdělené do kategorií, například obřad, hostina nebo portréty, a hosté v nich mohou zanechat vzkaz. Složka na disku je prostě hromada souborů, album je příběh vašeho dne, který se dá pohodlně procházet a snadno poslat dál.',
          'Hodí se hlavně tehdy, když chcete fotky ukázat širší rodině a přátelům, kteří nemohli přijet, nebo když nechcete po každé návštěvě vytahovat tištěnou knihu. Jestli vás zajímá srovnání s papírovou variantou, přečtěte si [porovnání digitálního a tištěného svatebního alba](/clanky/digitalni-vs-tistene-svatebni-album).',
        ],
      },
      {
        heading: 'Co v digitálním albu najdete',
        paragraphs: ['U Živé fotoknihy album obsahuje tyto věci (rozsah se mírně liší podle balíčku):'],
        list: [
          'galerii fotek rozdělenou do kategorií (záložek),',
          'lajkování fotek srdíčky,',
          'vzkazník pod galerií, kam hosté píšou přání a mohou přiložit fotky,',
          'sdílení jedním odkazem, který se otevře bez registrace,',
          'u balíčků STANDARD a PREMIUM ochranu galerie heslem,',
          'výběr z několika šablon a barevných stylů.',
        ],
        after: [
          'U všech balíčků mohou hosté ke vzkazu přiložit i vlastní fotky, třeba selfie z parketu nebo snímek, který fotograf nezachytil. Do limitu fotek alba se nepočítají. Srovnání balíčků najdete v [ceníku digitálního svatebního alba](/cenik).',
        ],
      },
      {
        heading: 'Kolik digitální svatební album stojí',
        paragraphs: [
          'Platí se jednorázově, bez měsíčního předplatného. Ceny jsou konečné, protože prodejce není plátce DPH. Dostupné jsou tři balíčky:',
        ],
        list: [
          `BASIC za ${formatPrice(basic.price)}: až ${basic.maxPhotos} fotek, hosting ${HOSTING.basic}, vzkazník s fotkami od hostů. Hodí se pro komorní obřady a menší oslavy.`,
          `STANDARD za ${formatPrice(standard.price)}: až ${standard.maxPhotos} fotek, hosting ${HOSTING.standard}, ochrana heslem. Pro běžné svatby.`,
          `PREMIUM za ${formatPrice(premium.price)}: až ${premium.maxPhotos} fotek, hosting ${HOSTING.premium}, vlastní doména 2. řádu (například jana-a-petr.cz), kterou za vás zařídíme, a prioritní podpora. Pro velké celodenní svatby.`,
        ],
        after: [
          'Jedna fotka může mít nejvýše 3 MB. Fyzická fotokniha není součástí žádného balíčku, ale lze ji k jakémukoli z nich přidat jako volitelný doplněk, cena je podle rozsahu a formátu a nabídku zašleme na vyžádání. Všechny detaily a srovnávací tabulku najdete v [ceníku](/cenik).',
        ],
      },
      {
        heading: 'Jak dlouho bude album online',
        paragraphs: [
          `Cena zahrnuje hosting po dobu uvedenou u balíčku: ${HOSTING.basic} u BASIC, ${HOSTING.standard} u STANDARD a ${HOSTING.premium} u PREMIUM. Třicet dní před koncem hostingu pošleme upozornění e-mailem. Hosting pak můžete prodloužit (${HOSTING_EXTENSION}), nebo si stáhnout všechny fotky v ZIP archivu.`,
          'Pokud hosting neprodloužíte, album se po skončení uzamkne a po 90 dnech se album i všechna data, tedy fotky a vzkazy, trvale smažou. Proto má smysl si fotky při doručení alba někam uložit i sami. Digitální album je skvělý způsob, jak fotky sdílet, ale není to jediná záloha vašich vzpomínek.',
        ],
      },
      {
        heading: 'Jak album vzniká a jak dlouho trvá',
        paragraphs: [
          'Vyberete balíček a styl a pošlete nám fotky, třeba přes Google Drive nebo Úschovnu.cz. Můžete nám také dát kontakt na fotografa a my si fotky vyžádáme sami. Album sestavíme do tří pracovních dnů od připsání platby a doručení fotek a pošleme ho ke schválení. Jedno kolo korektur je v ceně.',
          'Platba je jednoduchá: objednávka přes formulář je nezávazná, po jejím potvrzení vám pošleme e-mailem fakturu na celou částku se splatností 7 dní a zaplatíte ji bankovním převodem. Přístup (PIN ke správě alba, webu pro hosty nebo pozvánek) vám předáme až po připsání platby. Platbu kartou zatím nenabízíme. Odpovědi na další praktické otázky shrnuje stránka [časté dotazy k digitálnímu albu](/faq).',
        ],
      },
    ],
    faq: [
      {
        question: 'Kolik stojí digitální svatební album?',
        answer: `Podle balíčku ${formatPrice(basic.price)} (BASIC), ${formatPrice(standard.price)} (STANDARD) nebo ${formatPrice(premium.price)} (PREMIUM). Platba je jednorázová a hosting je v ceně na ${HOSTING.basic}, ${HOSTING.standard} nebo ${HOSTING.premium}. Aktuální přehled je v [ceníku](/cenik).`,
      },
      {
        question: 'Jak rychle bude album hotové?',
        answer: 'Do 3 pracovních dnů od připsání platby a doručení fotek. Poté ho dostanete ke schválení a jedno kolo korektur je v ceně.',
      },
      {
        question: 'Co se stane s albem po skončení hostingu?',
        answer: `Třicet dní předem pošleme upozornění e-mailem. Hosting můžete prodloužit (${HOSTING_EXTENSION}), nebo si stáhnout všechny fotky v ZIP archivu. Bez prodloužení se album uzamkne a po 90 dnech se trvale smaže.`,
      },
      {
        question: 'Mohu si k digitálnímu albu objednat i tištěnou fotoknihu?',
        answer: 'Ano, fyzická fotokniha je volitelný doplněk k jakémukoli balíčku. Hlavní službou zůstává digitální album a cena tisku se určuje podle rozsahu a formátu, nabídka je na vyžádání.',
      },
    ],
    datePublished: '2026-10-25',
    dateModified: '2026-10-25',
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'svatebni-vzkaznik-online-a-qr-kod',
    title: 'Svatební vzkazník online a QR kód na svatbě',
    metaTitle: 'Svatební vzkazník online a QR kód na svatbě',
    description:
      'Jak funguje svatební vzkazník online, kam s QR kódem a na co si dát pozor. Praktické tipy, jak od hostů získat přání a předat jim odkaz na album.',
    answer:
      'Svatební vzkazník online je místo, kam hosté napíšou novomanželům přání a ta se uloží přímo v albu, ne do papírové knihy. QR kód je jen pohodlný způsob, jak hostům předat odkaz: vytiskne se na kartičku nebo poděkování a po načtení telefonem otevře album.',
    sections: [
      {
        heading: 'Co je online vzkazník a k čemu je dobrý',
        paragraphs: [
          'Klasická svatební kniha hostů má své kouzlo, ale má i slabiny: leží na jednom stole, někdo do ní nestihne napsat a po svatbě skončí v knihovně. Online vzkazník řeší jiný problém. Přání se sbírají na jednom místě, které si novomanželé mohou otevřít kdykoli v telefonu a hosté k němu mají přístup přes odkaz.',
          'Nemusí jít o náhradu papírové knihy. Někteří novomanželé používají obojí: papírovou knihu na hostině a digitální vzkazník pro ty, kteří na svatbě nebyli, nebo se chtějí vyjádřit až později a v klidu.',
        ],
      },
      {
        heading: 'Jak vzkazník funguje v Živé fotoknize',
        paragraphs: [
          'Vzkazník je součástí alba, najdete ho pod galerií fotek, a to u všech tří balíčků. Hosté v něm mohou zanechat přání a přiložit fotky. K otevření alba nepotřebují aplikaci ani registraci, stačí jim odkaz.',
          'U všech balíčků včetně BASIC mohou hosté k přání přiložit i fotky přímo z telefonu (až 3), do limitu fotek alba se nepočítají. Fotky se zobrazí u vzkazu a zůstanou v albu po celou dobu hostingu. Podrobnosti najdete v [ceníku](/cenik).',
          'Jedna věc stojí za zmínku: vzkazy jsou součástí alba, a pokud po skončení hostingu album neprodloužíte, po 90 dnech se smaže spolu s fotkami i vzkazy. Pokud vám na přáních záleží, zvažte prodloužení hostingu, případně si je zkopírujte i jinam.',
        ],
      },
      {
        heading: 'Co je QR kód a proč se na svatbách používá',
        paragraphs: [
          'QR kód je čtvercový obrázek, ve kterém je zakódovaná internetová adresa. Stačí na něj namířit fotoaparát telefonu a po klepnutí na zobrazený odkaz se otevře stránka. Žádné přepisování dlouhé adresy, žádné překlepy.',
          'Na svatbách se QR kód hodí všude tam, kde chcete lidem předat odkaz na papíře: na stolních kartičkách, na pohlednici s poděkováním, na menu nebo na malé cedulce u dortu. Je to jen jiná podoba odkazu, nic víc.',
        ],
      },
      {
        heading: 'Důležité upřesnění: QR kód není samostatná funkce alba',
        paragraphs: [
          'Aby nedošlo k omylu: v nabídce Živé fotoknihy nenajdete QR kód jako zvláštní funkci. Album má svůj odkaz a QR kód si z něj můžete vytvořit sami v libovolném generátoru QR kódů (mnohé jsou zdarma), nebo ho za vás vytvoří vaše tiskárna či grafik.',
          'Pamatujte také na časový sled. Album sestavujeme z hotových fotek, tedy po svatbě, do tří pracovních dnů od připsání platby a doručení fotek. QR kód na kartičkách přímo na svatbě by tedy zatím vedl na album, které ještě neexistuje. Nejlépe funguje na poděkováních, která rozesíláte po svatbě, nebo ve zprávě, kterou hostům pošlete s odkazem na hotové album.',
        ],
      },
      {
        heading: 'Praktické tipy pro tisk QR kódu',
        paragraphs: ['Aby se kód načetl na první pokus, pomůže několik jednoduchých zásad:'],
        list: [
          'Tiskněte ho dost velký. Orientačně stačí několik centimetrů na stranu, na tabuli nebo plakát větší.',
          'Dbejte na kontrast: tmavý kód na světlém podkladu je nejspolehlivější a vzor nebo fotka pod kódem čtení zhoršují.',
          'Kolem kódu nechte prázdný okraj a nepřekrývejte ho ozdobami.',
          'Před hromadným tiskem si vyzkoušejte kód na dvou až třech různých telefonech.',
          'Vedle kódu uveďte i odkaz zapsaný textem pro hosty, kteří čtečku nepoužívají.',
          'Pokud album chráníte heslem (u STANDARD a PREMIUM), napište heslo zvlášť, ne do samotného kódu.',
        ],
      },
      {
        heading: 'Kdo vzkazy uvidí',
        paragraphs: [
          'Album není indexované ve vyhledávačích, takže ho Google nenajde. Vidí ho ten, komu odkaz pošlete. Kdo odkaz má, může ho teoreticky předat dál, proto je u STANDARD a PREMIUM k dispozici ochrana heslem. Více o nastavení soukromí najdete v [častých dotazech](/faq).',
        ],
      },
    ],
    faq: [
      {
        question: 'Musí hosté instalovat aplikaci?',
        answer: 'Ne. Album se otevře v běžném prohlížeči na telefonu i počítači, bez instalace a bez registrace.',
      },
      {
        question: 'Mohou hosté do vzkazníku přidat i fotku?',
        answer: 'Ano, u všech balíčků včetně BASIC může host ke vzkazu přiložit fotky z telefonu (až 3). Do limitu fotek alba se nepočítají.',
      },
      {
        question: 'Je QR kód součástí alba?',
        answer: 'Samostatnou funkci QR kódu v nabídce neuvádíme. Album má jednu adresu a QR kód z ní snadno vytvoříte v libovolném generátoru nebo ho připraví tiskárna.',
      },
      {
        question: 'Mohu album chránit heslem?',
        answer: 'Ano, ochrana galerie heslem je součástí balíčků STANDARD a PREMIUM. Porovnání balíčků najdete v [ceníku](/cenik).',
      },
    ],
    datePublished: '2026-10-25',
    dateModified: '2026-10-25',
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'digitalni-vs-tistene-svatebni-album',
    title: 'Digitální vs. tištěné svatební album',
    metaTitle: 'Digitální vs. tištěné svatební album | Živá fotokniha',
    description:
      'Digitální, nebo tištěné svatební album? Poctivé srovnání výhod, nevýhod a ceny. Nemusíte volit jen jedno: tisk lze přidat jako doplněk k digitálnímu albu.',
    answer: `Tištěné album je hmatatelná památka, digitální se snadno sdílí a otevře se kdekoli. Nemusíte volit jen jedno: u Živé fotoknihy je hlavní službou digitální album od ${formatPrice(basic.price)} a fyzickou fotoknihu si můžete přidat jako volitelný doplněk k jakémukoli balíčku.`,
    sections: [
      {
        heading: 'Hlavní rozdíly na první pohled',
        paragraphs: ['Obě varianty mají své místo. Nejdůležitější rozdíly shrnuje tento přehled:'],
        list: [
          'Forma: tištěné album je kniha na polici, digitální je webová stránka otevřená přes odkaz.',
          'Sdílení: tištěnou knihu uvidí ten, kdo ji drží v ruce, digitální album stačí poslat jako odkaz.',
          'Trvanlivost: papír nepotřebuje internet ani hosting, digitální album vyžaduje, aby běžela služba, která ho zobrazuje.',
          'Interaktivita: v digitálním albu hosté mohou lajkovat fotky a psát vzkazy, v papírové knize se do fotek nepíše.',
          'Cena: obvykle se liší podle rozsahu a provedení, u tisku hraje roli počet stran, formát a vazba.',
        ],
      },
      {
        heading: 'Co je na tištěném albu skvělé',
        paragraphs: [
          'Tištěnou fotoknihu si můžete vzít do rukou, položit na stůl a listovat jí s babičkou, která telefon nepoužívá. Nepotřebuje baterii ani připojení a pokud ji uložíte rozumně, vydrží dlouho. Mnoho lidí oceňuje i pocit, že mají z největšího dne života něco, co se dá darovat nebo zdědit.',
          'Slabinou bývá sdílení a úpravy. Pokud chcete album ukázat příbuzným v zahraničí, musíte vyrobit další výtisk nebo jim poslat fotky jinak. Změna po tisku znamená tisknout znovu.',
        ],
      },
      {
        heading: 'Co je na digitálním albu skvělé',
        paragraphs: [
          'Digitální album je vždy po ruce: v telefonu, v tabletu i v počítači. Přes jeden odkaz ho otevře celá rodina, ať je kdekoli. U nás je hotové do tří pracovních dnů od připsání platby a doručení fotek a jedno kolo korektur je v ceně, takže nemusíte týdny čekat na tiskárnu.',
          'Díky vzkazníku a lajkování fotek je album živé: hosté se do něj mohou vracet a zanechávat přání. U balíčků STANDARD a PREMIUM navíc můžete album zamknout heslem a rozhodnout, kdo ho smí vidět.',
        ],
      },
      {
        heading: 'Na co si u digitálního alba dát pozor',
        paragraphs: [
          `Digitální album není navždy samo od sebe. Hosting je v ceně na dobu uvedenou u balíčku (${HOSTING.basic}, ${HOSTING.standard} nebo ${HOSTING.premium}). Pak ho můžete prodloužit (${HOSTING_EXTENSION}), nebo si stáhnout všechny fotky v ZIP archivu. Bez prodloužení se album uzamkne a po 90 dnech se trvale smaže.`,
          'Doporučení platí obecně, ať používáte jakoukoli službu: ukládejte si originály fotek na vlastní disk a ještě jednu kopii někam jinam. Album je pohodlný způsob sdílení, ne jediná záloha.',
        ],
      },
      {
        heading: 'Kombinace obou: digitální album s volitelným tiskem',
        paragraphs: [
          'Nemusíte se rozhodovat striktně. K jakémukoli balíčku (BASIC, STANDARD i PREMIUM) si můžete přidat možnost nechat si z digitálního alba udělat i fyzickou fotoknihu. Hlavní službou zůstává digitální album a tisk je volitelný doplněk mimo cenu balíčku. Cena závisí na rozsahu a formátu a nabídku zašleme na vyžádání, proto zde konkrétní částku neuvádíme.',
          'Podrobnosti najdete v [ceníku u položky volitelný doplněk fyzická fotokniha](/cenik#fyzicka-fotokniha). Pokud si nejste jistí, napište nám přes kontaktní formulář.',
        ],
      },
      {
        heading: 'Jak se rozhodnout',
        paragraphs: ['Pomoci mohou tři jednoduché otázky:'],
        list: [
          'Kolik lidí bude chtít fotky vidět a kde žijí? Čím rozptýlenější okruh, tím víc se vyplatí digitální album.',
          'Chcete na polici památku, kterou lze držet v ruce? Pak zvažte i tisk.',
          'Potřebujete fotky rychle a rádi byste je mohli později upravit? Digitální varianta je pružnější.',
        ],
        after: [
          'Jedna z rozumných cest je začít digitálním albem a tisk případně přidat podle toho, jak se vám album osvědčí. Odpovědi na další otázky najdete v [častých dotazech](/faq).',
        ],
      },
    ],
    faq: [
      {
        question: 'Je digitální album náhradou za tištěnou fotoknihu?',
        answer: 'Může být, ale nemusí. Je to jiná forma: snadno se sdílí a otevře se kdekoli, ale na rozdíl od knihy vyžaduje hosting. Proto lze k digitálnímu albu přidat i fyzickou fotoknihu.',
      },
      {
        question: 'Lze objednat digitální album i tištěnou knihu zároveň?',
        answer: 'Ano. Fyzická fotokniha je volitelný doplněk k jakémukoli balíčku. Cena je podle rozsahu a formátu a nabídka je na vyžádání.',
      },
      {
        question: 'Co když skončí hosting digitálního alba?',
        answer: `Pošleme upozornění 30 dní předem. Hosting můžete prodloužit (${HOSTING_EXTENSION}), nebo si stáhnout fotky v ZIP archivu. Bez prodloužení se album po 90 dnech trvale smaže.`,
      },
      {
        question: 'Kolik stojí digitální album oproti tištěnému?',
        answer: `Digitální album začíná na ${formatPrice(basic.price)} jednorázově, včetně hostingu na ${HOSTING.basic}. Cena tisku se určuje podle rozsahu a formátu, kompletní přehled digitálních balíčků je v [ceníku](/cenik).`,
      },
    ],
    datePublished: '2026-10-25',
    dateModified: '2026-10-25',
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'jak-sdilet-svatebni-fotky-s-hosty',
    title: 'Jak sdílet svatební fotky s hosty',
    metaTitle: 'Jak sdílet svatební fotky s hosty | Živá fotokniha',
    description:
      'Jak poslat svatební fotky hostům tak, aby je otevřeli bez problémů: sdílená složka, chat, nebo online album? Porovnání, tipy i otázky soukromí.',
    answer:
      'Nejjednodušší je poslat hostům jeden odkaz na online album, které se otevře v mobilu i v počítači bez instalace a registrace. Odkaz můžete rozeslat e-mailem nebo přes chat, případně ho vytisknout na poděkování. U balíčků STANDARD a PREMIUM navíc album zamknete heslem.',
    sections: [
      {
        heading: 'Proč je sdílení svatebních fotek oříšek',
        paragraphs: [
          'Po svatbě máte stovky fotek a desítky lidí, kteří je chtějí vidět. Každý má jiný telefon, jinou aplikaci a jinou trpělivost. Někdo chce vidět jen pár záběrů, jiný si je chce stáhnout. Ke všemu fotky zpravidla pořizuje profesionální fotograf a hosté dělají vlastní snímky, takže vzniká několik zdrojů.',
          'Dobré sdílení má tři vlastnosti: jednoduše se otevře, fotky se zobrazí v dobré kvalitě a vy máte kontrolu nad tím, kdo je uvidí. Podívejme se na nejčastější možnosti.',
        ],
      },
      {
        heading: 'Možnosti sdílení a jejich slabiny',
        paragraphs: [],
        list: [
          'Sdílená složka (například Google Drive nebo Úschovna.cz). Je rychlá a vhodná k přenosu originálů, ale pro hosty je to jen seznam souborů. Odkaz u některých služeb po čase vyprší a není tu místo na vzkazy.',
          'Chat (WhatsApp, Messenger, SMS). Hodí se pro několik fotek. Chatovací aplikace fotky často zmenšují a poslat několik set snímků každému zvlášť je nepraktické.',
          'Tištěné fotky. Mají své kouzlo, ale bývají pomalejší a dražší a hostům v zahraničí je nepošlete tak snadno.',
          'Online album přes odkaz. Fotky jsou přehledně v kategoriích, otevřou se bez instalace a jeden odkaz stačí rozeslat všem.',
        ],
        after: [],
      },
      {
        heading: 'Jak sdílet album jedním odkazem',
        paragraphs: [
          'U Živé fotoknihy dostanete po schválení finální verze unikátní odkaz. Postup je jednoduchý:',
        ],
        list: [
          'Pošlete nám fotky (Google Drive, Úschovna.cz, nebo dejte kontakt na fotografa).',
          'Do tří pracovních dnů od připsání platby a doručení fotek dostanete album ke schválení, jedna korektura je v ceně.',
          'Odkaz rozešlete rodině a přátelům e-mailem, přes chat nebo ho přidejte do poděkování.',
          'Hosté kliknou, prohlížejí kategorie, lajkují fotky srdíčky a napíšou vzkaz do vzkazníku.',
        ],
        after: [
          'Hosté nemusí instalovat aplikaci ani se registrovat. To je zvlášť praktické pro starší příbuzné a pro ty, kdo žijí v zahraničí: otevřou odkaz a vidí totéž, co všichni ostatní. Podrobnosti o cenách a rozdílech mezi balíčky najdete v [ceníku digitálního svatebního alba](/cenik).',
        ],
      },
      {
        heading: 'Soukromí: kdo fotky uvidí',
        paragraphs: [
          'Album není indexované ve vyhledávačích, takže ho Google nenajde. Uvidí ho jen ten, komu odkaz pošlete. Základní odkaz je ale volně přístupný, takže ho může hostovi někdo předat dál. Pokud chcete mít větší kontrolu, zvolte balíček STANDARD nebo PREMIUM, kde lze album chránit heslem.',
          'Zvažte také, co sdílíte. Fotky dětí nebo hostů, kteří nechtějí být na internetu, se hodí jen do uzavřeného okruhu. Odkaz proto raději neposílejte do veřejných skupin na sociálních sítích. Pokud fotky pořídil fotograf, zkontrolujte ve smlouvě, zda je smíte sdílet.',
        ],
      },
      {
        heading: 'Kdy odkaz poslat a co s ním dál',
        paragraphs: [
          'Nejlepší chvíle je krátce po svatbě, kdy je zájem největší. Zpráva s odkazem může být osobní: pár vět poděkování, odkaz a prosba o vzkaz. Hosté se rádi vracejí k tomu, kde si mohou něco přečíst či napsat.',
          `Na konci hostingu album uzamkneme. Hosting můžete prodloužit (${HOSTING_EXTENSION}), nebo si stáhnout všechny fotky v ZIP archivu a poslat je dál třeba na flash disku. Jste fotograf a chcete albem obohatit své služby? Mrkněte na [partnerský program pro svatební fotografy](/pro-fotografy).`,
        ],
      },
    ],
    faq: [
      {
        question: 'Musí mít hosté účet nebo aplikaci?',
        answer: 'Ne. Album se otevře přes odkaz v běžném prohlížeči, bez instalace a bez registrace.',
      },
      {
        question: 'Může odkaz někdo předat dál?',
        answer: 'Základní odkaz je volně přístupný, takže ano. Chcete-li mít větší kontrolu, zvolte balíček STANDARD nebo PREMIUM s ochranou galerie heslem. Album není indexované ve vyhledávačích.',
      },
      {
        question: 'Kolik fotek se do alba vejde?',
        answer: `Podle balíčku až ${basic.maxPhotos} (BASIC), ${standard.maxPhotos} (STANDARD) nebo ${premium.maxPhotos} (PREMIUM) fotek v albu, každá nejvýše 3 MB. Fotky, které přidají hosté ve vzkazníku, se do limitu nepočítají. Přehled je v [ceníku](/cenik).`,
      },
      {
        question: 'Mohu si fotky později stáhnout?',
        answer: `Ano. Před koncem hostingu vám pošleme upozornění a můžete si stáhnout všechny fotky v ZIP archivu, nebo hosting prodloužit (${HOSTING_EXTENSION}).`,
      },
    ],
    datePublished: '2026-10-25',
    dateModified: '2026-10-25',
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'svatebni-fotoalbum-online-jak-vybrat',
    title: 'Svatební fotoalbum online: jak vybrat',
    metaTitle: 'Svatební fotoalbum online: jak vybrat | Živá fotokniha',
    description:
      'Jak vybrat svatební fotoalbum online: na co se dívat u ceny, hostingu, soukromí a funkcí. Praktický kontrolní seznam a přehled balíčků Živé fotoknihy.',
    answer: `Při výběru online svatebního alba sledujte hlavně cenu a co zahrnuje, délku hostingu a co se stane po jejím skončení, limit fotek a soukromí. U Živé fotoknihy jsou ceny (${formatPrice(basic.price)}, ${formatPrice(standard.price)}, ${formatPrice(premium.price)}), hosting i podmínky po jeho skončení veřejně uvedené v ceníku.`,
    sections: [
      {
        heading: 'Začněte tím, co od alba čekáte',
        paragraphs: [
          'Než porovnáte konkrétní služby, ujasněte si, k čemu album potřebujete. Chcete ukázat fotky vzdálené rodině? Sbírat vzkazy od hostů? Nebo mít jednoduše pohodlné místo, kde fotky uložit a sdílet? Podle toho se liší i důležitost jednotlivých parametrů.',
          'Dobrá zpráva je, že většina rozhodnutí se vejde do několika konkrétních otázek. Projděte si je při porovnávání nabídek.',
        ],
      },
      {
        heading: 'Kontrolní seznam: na co se ptát',
        paragraphs: [],
        list: [
          'Cena a co zahrnuje. Je platba jednorázová, nebo předplatné? Je v ceně hosting a jak dlouhý? Jsou ceny konečné, tedy i bez DPH, pokud prodejce není plátce?',
          'Délka hostingu. Hledejte konkrétní číslo (roky), ne obecné slogany. Zjistěte, kolik stojí prodloužení.',
          'Co se stane po skončení. Dostanete upozornění? Můžete si stáhnout fotky? Jak dlouho se data uchovávají?',
          'Limit fotek a kvality. Kolik fotek se vejde a jak velká může být jedna fotka?',
          'Soukromí. Je album skryté před vyhledávači? Jde ho chránit heslem?',
          'Funkce a jejich stav. Ověřte, které funkce jsou opravdu spuštěné a které jsou teprve plánované.',
          'Kdo album vytvoří a jak dlouho. Uděláte si ho sami v editoru, nebo ho připraví prodejce? Kolik kol korektur je v ceně?',
          'Kdo za službou stojí. Má web obchodní podmínky, ochranu osobních údajů a kontakt na provozovatele?',
        ],
      },
      {
        heading: 'Jak na tyto otázky odpovídá Živá fotokniha',
        paragraphs: [
          `Cena je jednorázová a konečná. BASIC stojí ${formatPrice(basic.price)} (až ${basic.maxPhotos} fotek, hosting ${HOSTING.basic}), STANDARD ${formatPrice(standard.price)} (až ${standard.maxPhotos} fotek, hosting ${HOSTING.standard}, ochrana heslem) a PREMIUM ${formatPrice(premium.price)} (až ${premium.maxPhotos} fotek, hosting ${HOSTING.premium}, vlastní doména 2. řádu, kterou zařídíme za vás). Jedna fotka může mít nejvýše 3 MB.`,
          `Po skončení hostingu pošleme upozornění 30 dní předem. Můžete prodloužit (${HOSTING_EXTENSION}), nebo si stáhnout fotky v ZIP archivu. Bez prodloužení se album uzamkne a po 90 dnech trvale smaže. Album není indexované ve vyhledávačích.`,
          'Album pro vás sestavíme do tří pracovních dnů od připsání platby a doručení fotek a jedno kolo korektur je v ceně. U všech balíčků mohou hosté přikládat fotky i do vzkazníku. Vše shrnuje [ceník digitálního svatebního alba](/cenik).',
        ],
      },
      {
        heading: 'Který balíček se hodí k jaké svatbě',
        paragraphs: ['Orientační vodítko podle popisu balíčků:'],
        list: [
          `BASIC (${formatPrice(basic.price)}) se hodí pro menší rodinné oslavy, komorní obřady nebo portrétní focení.`,
          `STANDARD (${formatPrice(standard.price)}) je určen pro běžné svatby a rodinná setkání a přidává ochranu galerie heslem.`,
          `PREMIUM (${formatPrice(premium.price)}) je pro velké celodenní svatby s velkým množstvím hostů, nabízí harmonogram akce, kombinaci šablon na míru, vlastní doménu a prioritní podporu.`,
        ],
        after: [
          'Pokud váš případ nezapadá, napište nám. Individuální řešení na míru domluvíme a cenu spočítáme. Doplňkově si můžete objednat i fyzickou fotoknihu, jak vysvětluje článek o [digitálním a tištěném svatebním albu](/clanky/digitalni-vs-tistene-svatebni-album).',
        ],
      },
      {
        heading: 'Vyzkoušejte si, než se rozhodnete',
        paragraphs: [
          'Nejlepší test je podívat se na skutečné album. Na webu najdete odkaz na živé demo, kde si můžete prohlédnout galerii, vzkazník i šablony. Na otázky ohledně ceny, platby nebo soukromí odpovídá stránka [časté dotazy o digitálním svatebním albu](/faq).',
          'A pokud jste svatební fotograf a hledáte pro své páry něco navíc, podívejte se na [stránku pro fotografy](/pro-fotografy).',
        ],
      },
    ],
    faq: [
      {
        question: 'Kolik fotek budu k albu potřebovat?',
        answer: `Záleží na velikosti svatby. BASIC pojme až ${basic.maxPhotos} fotek, STANDARD ${standard.maxPhotos} a PREMIUM ${premium.maxPhotos}. Jedna fotka může mít nejvýše 3 MB. Fotky od hostů ze vzkazníku jsou navíc a do limitu se nepočítají.`,
      },
      {
        question: 'Vyplatí se PREMIUM?',
        answer: `PREMIUM (${formatPrice(premium.price)}) dává smysl při velké svatbě s mnoha fotkami nebo pokud chcete vlastní doménu 2. řádu, kterou za vás zařídíme. Hosting je v něm na ${HOSTING.premium}. Srovnání je v [ceníku](/cenik).`,
      },
      {
        question: 'Mohu si album prohlédnout před objednávkou?',
        answer: 'Ano, na úvodní stránce webu je odkaz na živé demo se šablonami, galerií i vzkazníkem. Objednávka je nezávazná.',
      },
      {
        question: 'Co když mi bude chybět nějaká funkce?',
        answer: 'Funkce, které ještě nejsou spuštěné, jsou v ceníku označené „připravujeme“. Pokud potřebujete něco konkrétního, napište nám přes kontaktní formulář.',
      },
    ],
    datePublished: '2026-10-25',
    dateModified: '2026-10-25',
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function articleText(article: Article): string {
  const parts: string[] = [article.answer];
  for (const s of article.sections) {
    parts.push(s.heading, ...s.paragraphs, ...(s.list ?? []), ...(s.after ?? []));
  }
  for (const f of article.faq) parts.push(f.question, f.answer);
  return stripLinks(parts.join(' '));
}

export function articleWordCount(article: Article): number {
  return articleText(article).split(/\s+/).filter(Boolean).length;
}

/** Odhad doby čtení v minutách (cca 200 slov / min.). */
export function readingMinutes(article: Article): number {
  return Math.max(1, Math.round(articleWordCount(article) / 200));
}
