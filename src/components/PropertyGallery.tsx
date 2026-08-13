"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PropertyGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = useState(0);

  function prev() {
    setActive((i) => (i === 0 ? images.length - 1 : i - 1));
  }
  function next() {
    setActive((i) => (i === images.length - 1 ? 0 : i + 1));
  }

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden border hairline bg-pierre-deep">
        <Image
          src={images[active]}
          alt={`${title} — photo ${active + 1}`}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
        />
        {images.length > 1 && (
          <>
            <button
              aria-label="Photo précédente"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-blanc/90 p-2 text-encre shadow hover:bg-blanc"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              aria-label="Photo suivante"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-blanc/90 p-2 text-encre shadow hover:bg-blanc"
            >
              <ChevronRight size={20} />
            </button>
            <div className="plaque absolute bottom-3 right-3 bg-encre/80 px-2.5 py-1 text-xs text-blanc">
              {active + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-3">
          {images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              aria-label={`Voir la photo ${i + 1}`}
              className={`relative aspect-square overflow-hidden border-2 transition-colors ${
                active === i ? "border-cuivre" : "border-transparent"
              }`}
            >
              <Image src={src} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
