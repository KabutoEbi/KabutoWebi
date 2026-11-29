"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Props = {
  images: string[];
};

export default function TeamPhoto({ images }: Props) {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((i) => (i - 1 + images.length) % images.length);
  };

  const next = () => {
    setIndex((i) => (i + 1) % images.length);
  };

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setTimeout(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 30000);

    return () => clearTimeout(timer);
  }, [index, images.length]);

  if (images.length === 0) return null;

  return (
    <section className="w-full bg-teal-950 py-3 sm:py-5" aria-label="チーム写真">
      <div className="relative mx-auto flex w-full max-w-7xl items-center px-0 sm:px-4">

        {/* 前の写真 */}
        <button
          type="button"
          onClick={prev}
          disabled={images.length <= 1}
          aria-label="前の写真"
          className="absolute left-2 z-10 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-teal-950/75 text-white disabled:opacity-30 sm:static sm:size-auto sm:w-[12%] sm:bg-transparent lg:w-[16%]"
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

        {/* スライド画像 */}
        <div className="min-w-0 flex-1 overflow-hidden border-y-4 border-teal-500 sm:border-4">
          <div
            className="flex transition-transform duration-1000 ease-in-out"
            style={{
              transform: `translateX(-${index * 100}%)`,
            }}
          >
            {images.map((src, i) => (
              <div key={src} className="w-full shrink-0">
                <Image
                  src={src}
                  alt={`チーム写真 ${i + 1}`}
                  width={0}
                  height={0}
                  sizes="(max-width: 1280px) 100vw, 1024px"
                  className="block h-[clamp(13rem,45vw,32rem)] w-full object-cover"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>
        </div>

        {/* 次の写真 */}
        <button
          type="button"
          onClick={next}
          disabled={images.length <= 1}
          aria-label="次の写真"
          className="absolute right-2 z-10 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-teal-950/75 text-white disabled:opacity-30 sm:static sm:size-auto sm:w-[12%] sm:bg-transparent lg:w-[16%]"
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

      {/* インジケーター */}
      <div className="mt-3 flex justify-center gap-2 sm:mt-4">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`写真 ${i + 1} を表示`}
            aria-current={index === i}
            className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-colors ${
              index === i
                ? "bg-teal-400"
                : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
