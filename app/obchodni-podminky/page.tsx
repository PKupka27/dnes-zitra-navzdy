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
      intro="Tyto obchodní podmínky upravují vztah mezi prodávajícím a kupujícím při objednávce služby Živá fotokniha (digitální svatební album). Účinné od [DOPLNIT: datum]."
      sections={[
        {
          title: 'Prodávající',
          paragraphs: [
            `${SELLER.name}, IČO: ${SELLER.ico}, sídlo: ${SELLER.address}.`,
            `Kontakt: ${SELLER.email}, ${SELLER.phone}.`,
            '[DOPLNIT: zápis v živnostenském / obchodním rejstříku, DIČ pokud je plátce DPH]',
          ],
        },
        {
          title: 'Objednávka a uzavření smlouvy',
          paragraphs: [
            '[DOPLNIT: jak probíhá objednávka (formulář / email), kdy je smlouva uzavřena (např. potvrzením objednávky a úhradou zálohy), předání podkladů a fotek, termín dodání, počet korektur]',
          ],
        },
        {
          title: 'Cena a platba',
          paragraphs: [
            `Ceny balíčků jsou uvedeny v ceníku na webu. ${PRICE_NOTE}`,
            '[DOPLNIT: zálohová faktura (např. 50 %), doplatek, splatnost, způsoby platby]',
            `Doba hostingu v ceně: BASIC ${HOSTING.basic}, STANDARD ${HOSTING.standard}, PREMIUM ${HOSTING.premium}. Po skončení hostingu: ${HOSTING_AFTER_END}`,
          ],
        },
        {
          title: 'Odstoupení od smlouvy',
          paragraphs: [
            '[DOPLNIT: lhůta 14 dní pro spotřebitele; výjimka u služby/digitálního obsahu zhotoveného na míru a zahájeného s výslovným souhlasem spotřebitele; postup a vrácení plateb; vzorový formulář pro odstoupení]',
          ],
        },
        {
          title: 'Reklamace',
          paragraphs: [
            '[DOPLNIT: práva z vadného plnění, jak a kde reklamovat, lhůta pro vyřízení (max. 30 dní), dostupnost alba]',
          ],
        },
        {
          title: 'Mimosoudní řešení sporů a závěrečná ustanovení',
          paragraphs: [
            'K mimosoudnímu řešení spotřebitelských sporů je příslušná Česká obchodní inspekce (www.coi.cz).',
            '[DOPLNIT: rozhodné právo, změny podmínek, účinnost]',
          ],
        },
      ]}
    />
  );
}
