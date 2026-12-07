import { Gift, MessageCircle, CalendarHeart, Share2, PenTool, ImageIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Feature {
  Icon: LucideIcon;
  title: string;
  description: string;
  /** true = ještě není spuštěné (ceníková značka „připravujeme“). */
  soon?: boolean;
}

const features: Feature[] = [
  {
    Icon: ImageIcon,
    title: 'Krásné fotoalbum online',
    description:
      'Interaktivní galerie s profesionálně sestavenými stránkami. Přístupné odkudkoliv, na mobilu i počítači — bez instalace.',
  },
  {
    Icon: Gift,
    title: 'Poděkování za dary',
    description:
      'Přímo do alba přidáte osobní poděkování každému dárci. Hosté si snadno přečtou, jak jste z jejich daru měli radost.',
  },
  {
    Icon: MessageCircle,
    title: 'Vzkazy od hostů',
    description:
      'Nechte svatebčany, aby vám zanechali vzkaz přímo v albu. Sbírejte přání, vzpomínky a slova na pamětnou.',
  },
  {
    Icon: CalendarHeart,
    title: 'Vzkazy k výročí svatby',
    description:
      'Rok po svatbě pošleme novomanželům e-mail a na stránce výročí mohou hosté 30 dní psát vzkazy a přidávat fotky. Soukromý vzkaz uvidí jen pár, veřejný se ostatním ukáže až po jeho schválení. Hosté o připomínku požádají e-mailem ve vzkazníku. U balíčku BASIC jen tehdy, když prodloužíte hosting.',
  },
  {
    Icon: PenTool,
    title: 'Váš styl, vaše volba',
    description:
      'Vyberte si z několika elegantních šablon. Album si nakonfigurujete sami v editoru — nebo nám fotky pošlete a my to uděláme za vás.',
  },
  {
    Icon: Share2,
    title: 'Sdílení jedním odkazem',
    description:
      'Sdílejte jedním odkazem — rodina v zahraničí, přátelé v jiném městě, všichni vidí vše okamžitě. Bez instalace, bez registrace.',
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="co-dostanete"
      aria-labelledby="features-heading"
      className="py-24 px-6 bg-champagne-light"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">
            Co dostanete
          </p>
          <h2
            id="features-heading"
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal"
          >
            Co umí digitální svatební album:{' '}
            <em className="italic text-wine">víc než fotoalbum</em>
          </h2>
          <p className="text-charcoal/55 mt-4 max-w-xl mx-auto text-base">
            Váš den si zaslouží víc než statické stránky. Online album žije s vámi.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map(({ Icon, title, description, soon }) => (
            <article
              key={title}
              className="group flex flex-col gap-4 rounded-2xl border border-wine/10 bg-champagne-light/50 p-7 hover:border-wine/30 hover:bg-champagne-light transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-full bg-champagne border border-wine/20 group-hover:border-wine/50 transition-colors duration-200 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-wine" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg text-charcoal font-medium">
                {title}
                {soon && (
                  <span className="ml-2 align-middle rounded-full bg-gold-light/40 px-2 py-0.5 text-[10px] font-sans font-medium uppercase tracking-wide text-gold-dark">
                    připravujeme
                  </span>
                )}
              </h3>
              <p className="text-charcoal/60 text-sm leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
