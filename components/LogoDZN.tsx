interface LogoDZNProps {
  className?: string;
  /** Barva textu a rámečku. Default: wine pro světlé pozadí, předej cream pro tmavé. */
  color?: string;
  /** Zobrazit i rámeček. Default true. */
  withBorder?: boolean;
}

export default function LogoDZN({
  className,
  color = '#690B14',
  withBorder = true,
}: LogoDZNProps) {
  return (
    <svg
      viewBox="0 0 300 300"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Dnes. Zítra. Navždy. — svatební weby & půjčovna"
    >
      {/* Rámeček */}
      {withBorder && (
        <rect
          x="8"
          y="8"
          width="284"
          height="284"
          rx="18"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          opacity="0.7"
        />
      )}

      {/* Dnes. */}
      <text
        x="150"
        y="90"
        textAnchor="middle"
        fontFamily="'Great Vibes', cursive"
        fontSize="38"
        fill={color}
      >
        Dnes.
      </text>

      {/* ZÍTRA. */}
      <text
        x="150"
        y="163"
        textAnchor="middle"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="72"
        fontWeight="700"
        fill={color}
        letterSpacing="1"
      >
        ZÍTRA.
      </text>

      {/* Navždy. */}
      <text
        x="150"
        y="218"
        textAnchor="middle"
        fontFamily="'Great Vibes', cursive"
        fontSize="44"
        fill={color}
      >
        Navždy.
      </text>

      {/* Oddělovací linka vlevo */}
      <line x1="32" y1="248" x2="72" y2="248" stroke={color} strokeWidth="0.8" opacity="0.6" />

      {/* Podtitulek */}
      <text
        x="150"
        y="252"
        textAnchor="middle"
        fontFamily="'Inter', system-ui, sans-serif"
        fontSize="10"
        fill={color}
        letterSpacing="1.2"
        opacity="0.75"
      >
        svatební weby &amp; půjčovna
      </text>

      {/* Oddělovací linka vpravo */}
      <line x1="228" y1="248" x2="268" y2="248" stroke={color} strokeWidth="0.8" opacity="0.6" />
    </svg>
  );
}
