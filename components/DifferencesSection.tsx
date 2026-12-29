import { CalendarHeart, Lock, Mail } from 'lucide-react';

const differences = [
  {
    Icon: Lock,
    title: 'Soukromé vzkazy k výročí',
    text: 'K výročí svatby vám host může napsat vzkaz, který neuvidí nikdo z ostatních hostů. Fotku s komentářem může zveřejnit i pro ostatní, ti ji ale uvidí až po vašem schválení.',
  },
  {
    Icon: CalendarHeart,
    title: 'Připomínka po roce',
    text: 'V den prvního výročí svatby vám i hostům, kteří o to požádali, pošleme připomínku. Následujících 30 dní mohou hosté na stránce výročí přidávat nové vzkazy a fotky a psát vám, jak se od svatby mají.',
  },
  {
    Icon: Mail,
    title: 'Souhrn vzpomínek pro pár',
    text: 'Dva týdny po výročí vám pošleme e-mail se souhrnem příspěvků včetně textů soukromých vzkazů. Všechny vzkazy a fotky najdete ve správě alba.',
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
            <em className="italic text-gold-light">i po prvním výročí</em>
          </h2>
          <p className="text-cream/80 mt-4 max-w-2xl mx-auto text-base leading-relaxed">
            Ve svatebním albu nezůstanou jen fotky a vzkazy ze svatby. Na první výročí vám
            hosté mohou napsat znovu a přidat další vzpomínky.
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
          Host dostane připomínku, jen když se pod vzkazníkem přihlásí a odběr potvrdí v e-mailu.
          Výroční vzkazy fungují u zveřejněného alba, jehož hosting trvá aspoň 30 dní po výročí.
          U balíčku BASIC je proto potřeba hosting prodloužit. Platí pro první výročí svatby.
        </p>
      </div>
    </section>
  );
}
