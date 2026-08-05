interface Props {
  variant?: "dark" | "light";
}

export default function CheappsCredit({ variant = "light" }: Props) {
  const dark = variant === "dark";

  return (
    <a
      href="https://cheapps.cz"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Created by CheapApps — cheapps.cz"
      className={[
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border",
        "transition-all duration-200 group select-none",
        dark
          ? "border-gray-700 hover:border-gray-400 hover:bg-white/5"
          : "border-gray-200 hover:border-gray-400 hover:bg-gray-50",
      ].join(" ")}
    >
      <span className={`text-xs font-medium tracking-wide ${dark ? "text-gray-500" : "text-gray-400"}`}>
        created by
      </span>
      <svg
        viewBox="0 0 49 36"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        className={[
          "h-3.5 w-auto transition-colors duration-200",
          dark ? "text-gray-400 group-hover:text-white" : "text-gray-500 group-hover:text-gray-900",
        ].join(" ")}
        aria-hidden="true"
      >
        <circle cx="14" cy="24" r="8" />
        <rect x="10.5" y="34" width="7" height="28" rx="3" />
        <path d="M10.5 62 L4 62 L14 84 Z" />
        <path d="M17.5 62 L24 62 L14 84 Z" />
        <path
          fillRule="evenodd"
          d="M64 50 L93 34 A33 33 0 1 0 93 66 Z M64.5 32 A6.5 6.5 0 1 0 51.5 32 A6.5 6.5 0 1 0 64.5 32 Z"
        />
      </svg>
      <span
        className={[
          "text-xs font-bold tracking-tight transition-colors duration-200",
          dark ? "text-gray-300 group-hover:text-white" : "text-gray-600 group-hover:text-gray-900",
        ].join(" ")}
      >
        cheapps.cz
      </span>
    </a>
  );
}
