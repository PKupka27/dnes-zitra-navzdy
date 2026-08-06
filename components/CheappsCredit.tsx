import Image from 'next/image';

export default function CheappsCredit() {
  return (
    <a
      href="https://cheapps.cz"
      target="_blank"
      rel="noopener noreferrer"
      title="Vytvořeno cheapps.cz"
      aria-label="Vytvořeno cheapps.cz"
      className="opacity-50 hover:opacity-80 transition-opacity duration-200"
    >
      <Image
        src="/cheapps-logo.png"
        alt="cheapps.cz"
        width={120}
        height={48}
        style={{ height: 48, width: 'auto' }}
      />
    </a>
  );
}
