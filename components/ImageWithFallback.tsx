"use client";

import { useState } from "react";

/** Image de l'API ; si elle manque ou ne charge pas, visuel de marque de la maquette (jamais d'emplacement cassé). */
export function ImageWithFallback({ src, alt = "", className = "" }: { src?: string | null; alt?: string; className?: string }) {
  // On retient l'adresse en échec : une image remplacée dans le backoffice est retentée.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        aria-hidden="true"
        className={`grid place-items-center bg-gradient-to-br from-[#fff0d5] via-[#f6d9a6] to-[#e8f0d8] p-2 text-center text-[11px] font-extrabold tracking-wider text-[#27613a] ${className}`}
      >
        🌿 MARCHÉ DE YAMA
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- images de l'API, domaines inconnus à la compilation
    <img src={src} alt={alt} loading="lazy" onError={() => setFailedSrc(src)} className={`block bg-[#f4f0e8] object-cover ${className}`} />
  );
}
