import { CalendarHeart, Lock, Mail } from 'lucide-react';

const differences = [
  {
    Icon: Lock,
    title: 'Skryté vzkazy ze svatby',
    text: 'Hosté vám mohou už na svatbě zanechat tajný vzkaz nebo předpověď s fotkou. Zůstane zapečetěný na serveru — do prvního výročí si ho nemůže přečíst nikdo, ani novomanželé. V den výročí se odemkne a přijde i e-mailem.',
  },
  {
    Icon: CalendarHeart,
    title: 'Novinky od páru i hostů k výročí',
    text: 'K výročí můžete ve správě alba napsat novinky s fotkami, co je u vás za poslední rok nového — přihlášení hosté je dostanou v e-mailu a uvidí na stránce výročí. Hosté pak 30 dní přidávají vlastní vzkazy a fotky (soukromé jen pro vás, nebo veřejné po vašem schválení).',
  },
  {
    Icon: Mail,
    title: 'Souhrn vzpomínek e-mailem',
    text: 'Po 14 dnech dostane pár e-mailem souhrn všech příspěvků včetně textů soukromých vzkazů. Po skončení 30denního okna dostanou přihlášení hosté přehled schválených veřejných vzkazů. Funguje pro 1., 2. i 5. výročí podle délky hostingu.',
  },
];

export default function DifferencesSection() {
  return (
    <section
      id="cim-se-lisime"
      aria-labelledby="differences-heading"
      className="scroll-mt-20 py-20 px-6 bg-wine text-cream"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold-light text-xs tracking-[0.2em] uppercase font-medium mb-3">
            Čím se lišíme
          </p>
          <h2 id="differences-heading" className="font-serif text-3xl md:text-4xl lg:text-5xl">
            Album, ke kterému se vrátíte{' '}
            <em className="italic text-gold-light">i na další výročí</em>
          </h2>
          <p className="text-cream/80 mt-4 max-w-2xl mx-auto text-base leading-relaxed">
            Ve svatebním albu nezůstanou jen fotky a vzkazy ze svatby. Skryté vzkazy se odemknou
            na první výročí a k 1., 2. i 5. výročí si s hosty vyměníte novinky a vzpomínky.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {differences.map(({ Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-cream/20 bg-wine-dark/40 p-7">
              <div className="w-11 h-11 rounded-full border border-gold-light/40 flex items-center justify-center mb-5">
                <Icon className="w-5 h-5 text-gold-light" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl md:text-2xl mb-3">{title}</h3>
              <p className="text-cream/85 text-sm leading-relaxed">{text}</p>
            </article>
          ))}
        </div>

        <p className="text-cream/75 text-xs md:text-sm text-center mt-8 max-w-3xl mx-auto leading-relaxed">
          Host dostane e-mail, jen když se pod vzkazníkem přihlásí a odběr potvrdí (odhlásit se lze jedním kliknutím).
          Výroční funkce platí u zveřejněného alba, jehož hosting trvá aspoň 30 dní po daném výročí —
          u balíčku BASIC je proto potřeba hosting prodloužit.
        </p>
      </div>
    </section>
  );
}
