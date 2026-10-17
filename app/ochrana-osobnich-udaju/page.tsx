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
      intro="Informace o zpracování osobních údajů podle nařízení (EU) 2016/679 (GDPR). Účinné od [DOPLNIT: datum]."
      sections={[
        {
          title: 'Správce a zpracovatel',
          paragraphs: [
            `Správcem osobních údajů z kontaktního formuláře a objednávek je ${SELLER.name}, IČO: ${SELLER.ico}, sídlo: ${SELLER.address}, kontakt: ${SELLER.email}.`,
            '[DOPLNIT: u fotek a vzkazů v albu je správcem pár (objednatel) a prodávající zpracovatelem? — upřesnit roli; seznam dalších zpracovatelů (hosting, např. AWS Amplify, email, platby)]',
          ],
        },
        {
          title: 'Jaké údaje zpracováváme a proč',
          paragraphs: [
            'Kontaktní formulář: jméno, email, datum svatby, obsah zprávy — za účelem vyřízení poptávky a uzavření smlouvy.',
            '[DOPLNIT: fakturační údaje, právní základ (plnění smlouvy, oprávněný zájem, právní povinnost)]',
          ],
        },
        {
          title: 'Newsletter (páteční novinky)',
          paragraphs: [
            'Pokud se přihlásíte k odběru novinek, zpracováváme váš e-mail a záznam o udělení souhlasu (znění souhlasu, datum a čas, IP adresa a identifikace prohlížeče) a údaje o potvrzení či odhlášení odběru.',
            'Účel: zasílání novinek, inspirace a nabídek služby Dnes. Zítra. Navždy. zpravidla jednou týdně v pátek. Právní základ: váš souhlas podle čl. 6 odst. 1 písm. a) GDPR. Odběr je aktivní až po potvrzení odkazem v potvrzovacím e-mailu (double opt-in).',
            `Souhlas můžete kdykoli odvolat odkazem „Odhlásit odběr“ v každém e-mailu, nebo na ${SELLER.email}. Odvolání souhlasu nemá vliv na zákonnost zpracování před jeho odvoláním.`,
            'Údaje uchováváme po dobu trvání odběru; po odhlášení si ponecháme jen e-mail a záznam o souhlasu a jeho odvolání po dobu nezbytnou k prokázání souladu se zákonem [DOPLNIT: např. 3 roky]. Nepotvrzené přihlášky mažeme [DOPLNIT: např. po 30 dnech]. E-maily rozesíláme prostřednictvím služby Amazon Web Services (Amazon SES, region EU – Frankfurt); údaje jsou uloženy v databázi MongoDB Atlas [DOPLNIT: region].',
          ],
        },
        {
          title: 'Osobní údaje páru a hostů',
          paragraphs: [
            '[DOPLNIT: fotografie v albu, vzkazy a fotky nahrané hosty, jména ve vzkazníku; kdo za obsah odpovídá; jak může host požádat o odstranění svého vzkazu/fotky]',
          ],
        },
        {
          title: 'Doba uložení',
          paragraphs: [
            '[DOPLNIT: poptávky (např. X měsíců), účetní doklady (10 let), album a fotky po dobu hostingu + X dní, poté smazání]',
          ],
        },
        {
          title: 'Vaše práva',
          paragraphs: [
            'Máte právo na přístup, opravu, výmaz, omezení zpracování, přenositelnost údajů a vznesení námitky. Máte také právo podat stížnost u Úřadu pro ochranu osobních údajů (www.uoou.cz).',
            `Svá práva uplatníte na ${SELLER.email}. [DOPLNIT: lhůta pro vyřízení]`,
          ],
        },
        {
          title: 'Cookies',
          paragraphs: ['[DOPLNIT: používá web cookies / analytiku? Pokud ne, uveďte, že nepoužívá.]'],
        },
      ]}
    />
  );
}
