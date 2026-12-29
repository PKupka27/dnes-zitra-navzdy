import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { SELLER } from '@/lib/hosting';

export const metadata: Metadata = {
  title: 'Ochrana osobních údajů | Dnes. Zítra. Navždy.',
  description: 'Zásady zpracování osobních údajů služby Živá fotokniha.',
  alternates: { canonical: 'https://dneszitranavzdy.cz/ochrana-osobnich-udaju' },
};

export default function OchranaOsobnichUdajuPage() {
  return (
    <LegalPage
      title="Ochrana osobních údajů"
      intro="Informace o zpracování osobních údajů podle nařízení (EU) 2016/679 (GDPR). Účinné od 19. 10. 2026."
      sections={[
        {
          title: 'Správce a zpracovatel',
          paragraphs: [
            `Správcem osobních údajů z kontaktního formuláře a objednávek je ${SELLER.name}, IČO: ${SELLER.ico}, sídlo: ${SELLER.address}, kontakt: ${SELLER.email}.`,
            'U fotografií a vzkazů v albu je správcem objednatel (pár), my údaje zpracováváme jako zpracovatel na jeho pokyn. Využíváme tyto poskytovatele: Amazon Web Services (hosting webu a alba, ukládání fotek, e-maily přes Amazon SES – region EU) a MongoDB Atlas (databáze).',
          ],
        },
        {
          title: 'Jaké údaje zpracováváme a proč',
          paragraphs: [
            'Kontaktní formulář: jméno, email, datum svatby, obsah zprávy — za účelem vyřízení poptávky a uzavření smlouvy.',
            'Objednávka: jméno, e-mail, telefon a fakturační údaje. Právní základ: plnění smlouvy, u účetních dokladů plnění právní povinnosti.',
          ],
        },
        {
          title: 'Newsletter (páteční novinky)',
          paragraphs: [
            'Pokud se přihlásíte k odběru novinek, zpracováváme váš e-mail a záznam o udělení souhlasu (znění souhlasu, datum a čas, IP adresa a identifikace prohlížeče) a údaje o potvrzení či odhlášení odběru.',
            'Účel: zasílání novinek, inspirace a nabídek služby Dnes. Zítra. Navždy. zpravidla jednou týdně v pátek. Právní základ: váš souhlas podle čl. 6 odst. 1 písm. a) GDPR. Odběr je aktivní až po potvrzení odkazem v potvrzovacím e-mailu (double opt-in).',
            `Souhlas můžete kdykoli odvolat odkazem „Odhlásit odběr“ v každém e-mailu, nebo na ${SELLER.email}. Odvolání souhlasu nemá vliv na zákonnost zpracování před jeho odvoláním.`,
            'Údaje uchováváme po dobu trvání odběru; po odhlášení si ponecháme jen e-mail a záznam o souhlasu a jeho odvolání po dobu nezbytnou k prokázání souladu se zákonem 3 roky. Nepotvrzené přihlášky mažeme po 30 dnech. E-maily rozesíláme prostřednictvím služby Amazon Web Services (Amazon SES, region EU – Frankfurt); údaje jsou uloženy v databázi MongoDB Atlas (EU).',
          ],
        },
        {
          title: 'Osobní údaje páru a hostů',
          paragraphs: [
            'Album obsahuje fotografie předané párem a vzkazy, jména a fotky, které do vzkazníku vloží hosté. Za obsah alba odpovídá pár. Lajky u fotek ukládáme anonymně (bez IP adresy). Host může požádat o odstranění svého vzkazu nebo fotky u páru nebo na našem e-mailu.',
            'Pozvánky a potvrzení účasti: oslovení, případně e-mail hosta a odpověď (kdo přijde, jména, výběr jídla, dieta nebo alergie, vzkaz). Údaje zadává pár a hosté, slouží jen k přípravě svatby. Mažeme je 30 dní po dni svatby; fotky a vzkazy v albu se řídí dobou hostingu alba.',
            'Výročí svatby, skryté vzkazy a novinky od páru: pokud host ve vzkazníku nebo na stránce výročí výslovně požádá o připomenutí výročí e-mailem, ukládáme jeho e-mailovou adresu, text uděleného souhlasu a čas potvrzení (dvojité potvrzení – double opt-in, právní základ čl. 6 odst. 1 písm. a) GDPR a § 7 zákona č. 480/2004 Sb.). IP adresu ani prohlížeč u odběru neukládáme a e-mail není provázán s konkrétním vzkazem. Odhlásit se lze jedním kliknutím v každém e-mailu. Skryté vzkazy ze svatby (odemčené novomanželům v den výročí), výroční příspěvky hostů a novinky od páru (kronika) včetně případných fotografií jsou součástí alba.',
          ],
        },
        {
          title: 'Doba uložení',
          paragraphs: [
            'Poptávky, které nevedly k objednávce, uchováváme 12 měsíců. Účetní doklady 10 let. Album, fotky, vzkazy, skryté vzkazy, výroční příspěvky a novinky od páru uchováváme po dobu hostingu; po jeho skončení se album uzamkne a po 90 dnech jej trvale smažeme (včetně všech přihlášených e-mailů k výročí). Nepotvrzené e-mailové přihlášky k výročí se bez potvrzení do 7 dnů nepoužijí a odhlášené adresy nadále neoslovujeme.',
          ],
        },
        {
          title: 'Vaše práva',
          paragraphs: [
            'Máte právo na přístup, opravu, výmaz, omezení zpracování, přenositelnost údajů a vznesení námitky. Máte také právo podat stížnost u Úřadu pro ochranu osobních údajů (www.uoou.cz).',
            `Svá práva uplatníte na ${SELLER.email}. Žádost vyřídíme nejpozději do 30 dnů.`,
          ],
        },
        {
          title: 'Cookies',
          paragraphs: ['Web nepoužívá analytické ani reklamní cookies. Ukládáme jen technicky nezbytná data (např. odemčení zaheslovaného alba, anonymní identifikátor pro lajky a vzkazy uložený v prohlížeči).'],
        },
      ]}
    />
  );
}
