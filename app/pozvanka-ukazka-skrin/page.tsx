import type { Metadata } from 'next';
import { DemoInvitationPage } from '../pozvanka-ukazka/DemoInvitationPage';

export const metadata: Metadata = {
  title: 'Ukázka animované svatební pozvánky ve starožitné skříni | Dnes. Zítra. Navždy.',
  description:
    'Ukázka digitální svatební pozvánky ve vyřezávané dřevěné skříni. Klepněte na klíček, dvířka se otevřou a ukážou pozvánku smyšleného páru Kláry a Ondřeje.',
  robots: { index: false, follow: true },
};

export default function PozvankaUkazkaSkrinPage() {
  return <DemoInvitationPage variant="wardrobe" />;
}
