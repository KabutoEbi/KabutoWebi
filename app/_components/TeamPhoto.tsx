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
    <section
      aria-label="チーム写真"
      aria-roledescription="カルーセル"
      className="w-full bg-teal-950 py-3 sm:py-5"
    >
      <div className="relative w-full [--photo-side-space:0rem] sm:[--photo-side-space:12vw] lg:[--photo-side-space:16vw]">
        <button
          aria-label="前の写真"
          className="absolute left-2 top-1/2 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-teal-950/75 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-30 sm:left-0 sm:w-[var(--photo-side-space)] sm:bg-transparent"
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

        <div className="mx-auto w-[calc(100%-2*var(--photo-side-space))] overflow-hidden border-y-4 border-teal-500 sm:border-4">
          <div
            className="flex transition-transform duration-1000 ease-in-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {images.map((src, i) => (
              <div
                aria-hidden={index !== i}
                className="relative h-[clamp(13rem,45vw,32rem)] w-full shrink-0"
                key={src}
              >
                <Image
                  alt={`チーム写真 ${i + 1}`}
                  className="object-cover"
                  fill
                  preload={i === 0}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 76vw, 68vw"
                  src={src}
                />
              </div>
            ))}
          </div>
        </div>

        <button
          aria-label="次の写真"
          className="absolute right-2 top-1/2 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-teal-950/75 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-30 sm:right-0 sm:w-[var(--photo-side-space)] sm:bg-transparent"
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
            className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${index === i ? "bg-teal-400" : "bg-white/40"}`}
            key={src}
            onClick={() => setIndex(i)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}
