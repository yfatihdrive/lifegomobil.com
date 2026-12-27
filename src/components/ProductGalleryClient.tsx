"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGalleryClient({
  productName,
  images,
}: {
  productName: string;
  images: string[];
}) {
  const uniqueImages = Array.from(new Set(images));
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSrc = uniqueImages[activeIndex] ?? uniqueImages[0];

  return (
    <div className="space-y-4">
      <div className="rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm">
        <Image
          src={activeSrc}
          alt={productName}
          width={800}
          height={600}
          priority
          className="w-full aspect-[4/3] object-contain bg-slate-50"
        />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {uniqueImages.slice(0, 4).map((img, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={img}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`${productName} görsel ${i + 1}`}
              className={`rounded-2xl overflow-hidden border-2 bg-white transition cursor-pointer ${
                isActive
                  ? "border-[#00B4D8] shadow-sm"
                  : "border-slate-200 hover:border-slate-300 opacity-80 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`${productName} küçük görsel ${i + 1}`}
                width={200}
                height={150}
                className="w-full aspect-[4/3] object-contain bg-slate-50"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
