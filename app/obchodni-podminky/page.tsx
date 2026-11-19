import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { HOSTING, HOSTING_AFTER_END, PRICE_NOTE, SELLER } from '@/lib/hosting';

export const metadata: Metadata = {
  title: 'Obchodní podmínky | Dnes. Zítra. Navždy.',
  description: 'Obchodní podmínky služby Živá fotokniha — digitální svatební album.',
  alternates: { canonical: 'https://dneszitranavzdy.cz/obchodni-podminky' },
};

export default function ObchodniPodminkyPage() {
  return (
    <LegalPage
      title="Obchodní podmínky"
      intro="Tyto obchodní podmínky upravují vztah mezi prodávajícím a kupujícím při objednávce služby Živá fotokniha (digitální svatební album). Účinné od 19. 11. 2026."
      sections={[
        {
          title: 'Prodávající',
          paragraphs: [
            `${SELLER.name}, IČO: ${SELLER.ico}, sídlo: ${SELLER.address}.`,
            `Kontakt: ${SELLER.email}, ${SELLER.phone}.`,
            'Prodávající je fyzická osoba podnikající podle živnostenského zákona, zapsaná v živnostenském rejstříku. Prodávající není plátcem DPH.',
          ],
        },
        {
          title: 'Objednávka a uzavření smlouvy',
          paragraphs: [
            'Objednávku lze učinit formulářem na webu nebo e-mailem. Objednávka odeslaná formulářem je nezávazná. Smlouva je uzavřena potvrzením objednávky ze strany prodávajícího e-mailem.',
            'Kupující předá fotografie (např. odkazem na Google Drive nebo Úschovnu, případně kontaktem na fotografa). Prodávající album připraví do 3 pracovních dnů od připsání platby a doručení kompletních podkladů a předá jej ke schválení. V ceně je jedno kolo korektur.',
          ],
        },
        {
          title: 'Cena a platba',
          paragraphs: [
            `Ceny balíčků jsou uvedeny v ceníku na webu. ${PRICE_NOTE}`,
            'Po potvrzení objednávky vystaví prodávající fakturu na celou cenu a zašle ji kupujícímu e-mailem. Splatnost faktury je 7 dní. Platí se bankovním převodem na účet uvedený na faktuře. Platbu kartou prodávající zatím nenabízí. Přístup ke službě (PIN ke správě alba, webu pro hosty nebo pozvánek) předá prodávající až po připsání platby.',
            `Doba hostingu v ceně: BASIC ${HOSTING.basic}, STANDARD ${HOSTING.standard}, PREMIUM ${HOSTING.premium}. Po skončení hostingu: ${HOSTING_AFTER_END}`,
          ],
        },
        {
          title: 'Odstoupení od smlouvy',
          paragraphs: [
            'Spotřebitel může od smlouvy odstoupit bez udání důvodu do 14 dnů ode dne jejího uzavření, a to oznámením na e-mail prodávajícího.',
            'Úhradou faktury spotřebitel výslovně žádá, aby prodávající začal službu poskytovat před uplynutím této lhůty. Po připsání platby prodávající předá přístup (PIN ke správě). Pokud je služba poté zcela poskytnuta, právo na odstoupení zaniká (§ 1837 písm. a) občanského zákoníku). Při odstoupení po předání přístupu, ale před úplným poskytnutím služby, uhradí spotřebitel poměrnou část ceny za již poskytnuté plnění.',
            'Přijaté platby vrátíme do 14 dnů od odstoupení bankovním převodem na účet, ze kterého byly zaplaceny, pokud se s kupujícím nedohodneme jinak.',
          ],
        },
        {
          title: 'Reklamace',
          paragraphs: [
            'Pokud album nefunguje nebo neodpovídá objednávce, kontaktujte nás na e-mailu prodávajícího s popisem vady. Reklamaci vyřídíme bez zbytečného odkladu, nejpozději do 30 dnů od jejího uplatnění.',
            'Usilujeme o nepřetržitou dostupnost alba po celou dobu hostingu. Krátkodobé výpadky způsobené údržbou nebo poskytovateli infrastruktury nejsou vadou plnění.',
          ],
        },
        {
          title: 'Mimosoudní řešení sporů a závěrečná ustanovení',
          paragraphs: [
            'K mimosoudnímu řešení spotřebitelských sporů je příslušná Česká obchodní inspekce (www.coi.cz).',
            'Smluvní vztah se řídí právním řádem České republiky, zejména zákonem č. 89/2012 Sb., občanský zákoník. Prodávající může podmínky změnit; pro již uzavřené smlouvy platí znění účinné v době objednávky.',
          ],
        },
      ]}
    />
  );
}
