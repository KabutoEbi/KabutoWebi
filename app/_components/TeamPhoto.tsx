"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Props = {
  images: string[];
};

export default function TeamPhoto({ images }: Props) {
  const [index, setIndex] = useState(0);

  const showPreviousImage = () =>
    setIndex((current) => (current - 1 + images.length) % images.length);
  const showNextImage = () =>
    setIndex((current) => (current + 1) % images.length);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setTimeout(() => {
      setIndex((current) => (current + 1) % images.length);
    }, 30000);

    return () => clearTimeout(timer);
  }, [index, images.length]);

  if (images.length === 0) return null;

  return (
    <section className="w-full bg-teal-950 py-3 sm:py-5" aria-label="チーム写真">
      <div className="relative mx-auto flex w-full max-w-7xl items-center px-0 sm:px-4">
        <button
          aria-label="前の写真"
          className="absolute left-2 z-10 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-teal-950/75 text-white disabled:opacity-30 sm:static sm:size-auto sm:w-[12%] sm:bg-transparent lg:w-[16%]"
          disabled={images.length <= 1}
          onClick={showPreviousImage}
          type="button"
        >
          <svg
            className="size-7 sm:size-9"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <div className="min-w-0 flex-1 overflow-hidden border-y-4 border-teal-500 sm:border-4">
          <div
            className="flex transition-transform duration-1000 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {images.map((src, i) => (
              <div key={src} className="w-full shrink-0">
                <Image
                  alt={`チーム写真 ${i + 1}`}
                  className="block h-[clamp(13rem,45vw,32rem)] w-full object-cover"
                  height={0}
                  priority={i === 0}
                  sizes="(max-width: 1280px) 100vw, 1024px"
                  src={src}
                  width={0}
                />
              </div>
            ))}
          </div>
        </div>

        <button
          aria-label="次の写真"
          className="absolute right-2 z-10 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-teal-950/75 text-white disabled:opacity-30 sm:static sm:size-auto sm:w-[12%] sm:bg-transparent lg:w-[16%]"
          disabled={images.length <= 1}
          onClick={showNextImage}
          type="button"
        >
          <svg
            className="size-7 sm:size-9"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="mt-3 flex justify-center gap-2 sm:mt-4">
        {images.map((src, i) => (
          <button
            aria-current={index === i}
            aria-label={`写真 ${i + 1} を表示`}
            className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-colors ${index === i ? "bg-teal-400" : "bg-white/40"}`}
            key={src}
            onClick={() => setIndex(i)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}
