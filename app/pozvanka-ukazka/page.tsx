import type { Metadata } from 'next';
import { DemoInvitationPage } from './DemoInvitationPage';

export const metadata: Metadata = {
  title: 'Ukázka animované svatební pozvánky v obálce | Dnes. Zítra. Navždy.',
  description:
    'Ukázka digitální svatební pozvánky v obálce s pečetí. Klepněte na pečeť, obálka se otevře a ukáže pozvánku smyšleného páru Kláry a Ondřeje.',
  robots: { index: false, follow: true },
};

export default function PozvankaUkazkaPage() {
  return <DemoInvitationPage variant="envelope" />;
}
