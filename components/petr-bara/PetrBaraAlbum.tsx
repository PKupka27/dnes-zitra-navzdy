"use client";
/**
 * PetrBaraAlbum — Timeline-style wedding album for Petr & Bára.
 * Deployed at dneszitranavzdy.cz/petr-bara.
 *
 * Uses fonts available in dneszitranavzdy layout:
 *   var(--font-playfair), font-sans (Inter).
 */

import { useState } from "react";
import Image from "next/image";
import { chapters, weddingInfoPB, Photo } from "@/data/petrBaraPhotos";
import { Lightbox } from "@/components/petr-bara/Lightbox";
import { GuestBook } from "@/components/petr-bara/GuestBook";

const GOLD = "#c9a84c";

function flatPhotos(): Photo[] {
  return chapters.flatMap((c) => c.photos);
}

export function PetrBaraAlbum() {
  const all = flatPhotos();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  let globalIndex = 0;

  return (
    <div className="min-h-screen bg-[#f4f1eb] text-[#1e3355]">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f4f1eb]/90 backdrop-blur-sm border-b border-[#1e3355]/10">
        <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
          <span
            className="text-lg font-medium italic text-[#1e3355]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {weddingInfoPB.coupleNames}
          </span>
          <span className="text-[10px] tracking-[0.45em] uppercase hidden sm:block" style={{ color: GOLD }}>
            {weddingInfoPB.date}
          </span>
        </div>
      </nav>

      {/* HERO */}
      <div className="relative h-screen w-full overflow-hidden">
        <Image
          src="/redlichovi/Redlichovi-01689.jpg"
          alt={`Svatba ${weddingInfoPB.coupleNames}`}
          fill
          className="object-cover brightness-[0.42]"
          priority
          sizes="100vw"
          style={{ objectPosition: "50% 35%" }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
          <p
            className="text-xs tracking-[0.6em] uppercase mb-6 animate-fade-in"
            style={{ color: GOLD, animationDelay: "0.1s", opacity: 0, animation: "fadeIn 1s 0.2s ease both" }}
          >
            {weddingInfoPB.date}
          </p>
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-light mb-5 drop-shadow-lg"
            style={{
              fontFamily: "var(--font-playfair)",
              fontStyle: "italic",
              animation: "fadeInUp 0.9s 0.4s ease both",
              opacity: 0,
            }}
          >
            {weddingInfoPB.coupleNames}
          </h1>
          <div className="w-16 h-px mb-4" style={{ backgroundColor: GOLD, animation: "fadeIn 1s 0.7s ease both", opacity: 0 }} />
          <p
            className="text-xs tracking-[0.35em] uppercase text-white/60"
            style={{ animation: "fadeIn 1s 0.8s ease both", opacity: 0 }}
          >
            {all.length} fotografií · Časová osa
          </p>
        </div>
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30"
          style={{ animation: "bounce-slow 2s ease-in-out 1.2s infinite" }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* TIMELINE */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-20">
        {chapters.map((chapter) => {
          const items = chapter.photos.map((photo) => ({ photo, index: globalIndex++ }));

          return (
            <div key={chapter.id} className="mb-24">

              {/* Chapter header - desktop */}
              <div className="hidden md:flex items-center justify-center mb-14 relative">
                <div className="w-full h-px bg-[#1e3355]/15 absolute" />
                <div className="relative z-10 bg-[#f4f1eb] px-8 py-3 border border-[#1e3355]/20 text-center">
                  <p className="text-[10px] tracking-[0.45em] uppercase mb-0.5" style={{ color: GOLD }}>
                    {chapter.subtitle}
                  </p>
                  <h2 className="text-xl font-semibold tracking-widest uppercase text-[#1e3355]">
                    {chapter.title}
                  </h2>
                </div>
              </div>

              {/* Chapter header - mobile */}
              <div className="md:hidden mb-10 pl-8">
                <p className="text-[10px] tracking-[0.4em] uppercase mb-1" style={{ color: GOLD }}>
                  {chapter.subtitle}
                </p>
                <h2 className="text-2xl font-semibold text-[#1e3355]">{chapter.title}</h2>
              </div>

              {/* Photos */}
              <div className="relative">
                {/* Vertical line - mobile (left) */}
                <div className="absolute left-3 top-0 bottom-0 w-px bg-[#1e3355]/15 md:hidden" />
                {/* Vertical line - desktop (center) */}
                <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[#1e3355]/15 hidden md:block" />

                <div className="flex flex-col gap-12 md:gap-16">
                  {items.map(({ photo, index }, i) => {
                    const isLeft = i % 2 === 0;
                    const photoH = photo.portrait ? 360 : 250;

                    return (
                      <div key={photo.id} className="relative">

                        {/* Mobile */}
                        <div className="md:hidden flex gap-5 pl-8">
                          <div
                            className="absolute left-[7px] top-4 w-3 h-3 rounded-full border-2 border-[#f4f1eb]"
                            style={{ backgroundColor: "#1e3355" }}
                          />
                          <button
                            className="relative flex-1 aspect-[3/2] overflow-hidden group cursor-pointer"
                            onClick={() => setLightboxIndex(index)}
                            aria-label="Otevřít fotografii"
                          >
                            <Image
                              src={photo.src} alt="Svatební fotografie" fill
                              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                              style={{ objectPosition: photo.objectPosition ?? "center" }}
                              sizes="90vw"
                            />
                          </button>
                        </div>

                        {/* Desktop alternating */}
                        <div className="hidden md:flex items-center gap-0">
                          {isLeft ? (
                            <>
                              <div className="w-[44%] flex flex-col items-end gap-2">
                                <button
                                  className="relative w-full overflow-hidden group cursor-pointer"
                                  style={{ height: photoH }}
                                  onClick={() => setLightboxIndex(index)}
                                  aria-label="Otevřít fotografii"
                                >
                                  <Image
                                    src={photo.src} alt="Svatební fotografie" fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                    style={{ objectPosition: photo.objectPosition ?? "center" }}
                                    sizes="44vw"
                                  />
                                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                                </button>
                                {photo.caption && (
                                  <p className="text-xs text-[#1e3355]/50 italic text-right leading-relaxed max-w-[90%]">
                                    {photo.caption}
                                  </p>
                                )}
                              </div>
                              <div className="w-[12%] flex justify-center">
                                <div className="w-3 h-3 rounded-full border-2 border-[#f4f1eb] shadow-sm" style={{ backgroundColor: GOLD }} />
                              </div>
                              <div className="w-[44%] flex items-center pl-4">
                                <span className="text-6xl font-bold tabular-nums select-none" style={{ color: "#1e3355", opacity: 0.06 }}>
                                  {String(i + 1).padStart(2, "0")}
                                </span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="w-[44%] flex items-center justify-end pr-4">
                                <span className="text-6xl font-bold tabular-nums select-none" style={{ color: "#1e3355", opacity: 0.06 }}>
                                  {String(i + 1).padStart(2, "0")}
                                </span>
                              </div>
                              <div className="w-[12%] flex justify-center">
                                <div className="w-3 h-3 rounded-full border-2 border-[#f4f1eb] shadow-sm" style={{ backgroundColor: GOLD }} />
                              </div>
                              <div className="w-[44%] flex flex-col gap-2">
                                <button
                                  className="relative w-full overflow-hidden group cursor-pointer"
                                  style={{ height: photoH }}
                                  onClick={() => setLightboxIndex(index)}
                                  aria-label="Otevřít fotografii"
                                >
                                  <Image
                                    src={photo.src} alt="Svatební fotografie" fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                    style={{ objectPosition: photo.objectPosition ?? "center" }}
                                    sizes="44vw"
                                  />
                                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                                </button>
                                {photo.caption && (
                                  <p className="text-xs text-[#1e3355]/50 italic leading-relaxed max-w-[90%]">
                                    {photo.caption}
                                  </p>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CLOSING */}
      <div className="border-t border-[#1e3355]/10 mx-8" />
      <div className="py-16 text-center">
        <div className="w-8 h-px mx-auto mb-6" style={{ backgroundColor: GOLD }} />
        <p
          className="text-3xl italic mb-2"
          style={{ fontFamily: "var(--font-playfair)", color: "#1e3355", opacity: 0.7 }}
        >
          &ldquo;{weddingInfoPB.closingQuote}&rdquo;
        </p>
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#1e3355]/40 mt-4">
          {weddingInfoPB.coupleNames} · {weddingInfoPB.date}
        </p>
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#1e3355]/25 mt-1">
          {weddingInfoPB.photographer}
        </p>
      </div>

      {/* GUESTBOOK */}
      <GuestBook weddingId="petr-bara" />

      {/* FOOTER */}
      <footer className="py-8 text-center border-t border-[#1e3355]/8">
        <p className="text-xs text-[#1e3355]/25 tracking-widest uppercase">Dnes · Zítra · Navždy</p>
      </footer>

      {/* LIGHTBOX */}
      {lightboxIndex !== null && (
        <Lightbox
          photos={all}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
