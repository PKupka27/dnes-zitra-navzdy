import Link from 'next/link';

const LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Vykreslí text s odkazy zapsanými jako [text](/cesta) (vnitřní odkazy přes next/link). */
export default function RichText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  LINK_RE.lastIndex = 0;
  while ((match = LINK_RE.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    nodes.push(
      <Link
        key={`${match.index}-${match[2]}`}
        href={match[2]}
        className="text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200"
      >
        {match[1]}
      </Link>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}
