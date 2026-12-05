"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Props = {
  images: string[];
};

export default function TeamPhoto({ images }: Props) {
  const [position, setPosition] = useState(
    images.length > 1 ? images.length : 0,
  );
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isSliding, setIsSliding] = useState(false);
  const index =
    images.length > 0
      ? ((position % images.length) + images.length) % images.length
      : 0;
  const carouselImages =
    images.length > 1 ? [...images, ...images, ...images] : images;

  const showPreviousImage = () => setPosition((current) => current - 1);
  const showNextImage = () => setPosition((current) => current + 1);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setTimeout(() => {
      setPosition((current) => current + 1);
    }, 30000);

    return () => clearTimeout(timer);
  }, [index, images.length]);

  useEffect(() => {
    if (isTransitioning) return;

    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setIsTransitioning(true));
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [isTransitioning]);

  const normalizePosition = () => {
    if (images.length <= 1) return;

    if (position >= images.length * 2) {
      setIsTransitioning(false);
      setPosition((current) => current - images.length);
    } else if (position < images.length) {
      setIsTransitioning(false);
      setPosition((current) => current + images.length);
    }
  };

  const finishSliding = () => {
    setIsSliding(false);
    normalizePosition();
  };

  if (images.length === 0) return null;

  return (
    <section
      aria-label="チーム写真"
      aria-roledescription="カルーセル"
      className="w-full border-b-4 border-teal-950 bg-teal-950"
    >
      <div className="relative w-full overflow-hidden [--photo-gap:4rem] [--photo-slant:5rem] [--photo-step:calc(var(--photo-width)-var(--photo-slant)+var(--photo-gap))] [--photo-width:92vw] sm:[--photo-gap:5rem] sm:[--photo-slant:7rem] sm:[--photo-width:82vw] lg:[--photo-slant:9rem] lg:[--photo-width:72vw]">
        <button
          aria-label="前の写真"
          className={`absolute top-1/2 z-20 flex size-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-teal-950/75 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-30 sm:size-12 ${isSliding ? "pointer-events-none opacity-0" : "opacity-100"}`}
          disabled={images.length <= 1}
          onClick={showPreviousImage}
          style={{
            left:
              "calc(50% - var(--photo-width) / 2 + var(--photo-slant) / 2 - var(--photo-gap) / 2)",
          }}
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

        <div
          className={`flex w-max motion-reduce:transition-none ${isTransitioning ? "transition-transform duration-1000 ease-in-out" : ""}`}
          onTransitionEnd={finishSliding}
          onTransitionStart={() => setIsSliding(true)}
          style={{
            transform: `translateX(calc(50vw - var(--photo-width) / 2 - ${position} * var(--photo-step)))`,
          }}
        >
          {carouselImages.map((src, i) => (
            <div
              aria-hidden={i !== position}
              className="relative h-[clamp(13rem,45vw,32rem)] w-[var(--photo-width)] shrink-0 [clip-path:polygon(var(--photo-slant)_0,100%_0,calc(100%_-_var(--photo-slant))_100%,0_100%)] [margin-right:calc(var(--photo-slant)*-1+var(--photo-gap))]"
              key={`${Math.floor(i / images.length)}-${src}`}
            >
              <Image
                alt={`チーム写真 ${(i % images.length) + 1}`}
                className="object-cover"
                fill
                preload={i === position}
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 82vw, 72vw"
                src={src}
              />
            </div>
          ))}
        </div>

        <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 gap-2 rounded-full bg-teal-950/60 px-3 py-2 sm:bottom-4">
          {images.map((src, i) => (
            <button
              aria-current={index === i}
              aria-label={`写真 ${i + 1} を表示`}
              className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${index === i ? "bg-teal-400" : "bg-white/40"}`}
              key={src}
              onClick={() => setPosition(images.length + i)}
              type="button"
            />
          ))}
        </div>

        <button
          aria-label="次の写真"
          className={`absolute top-1/2 z-20 flex size-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-teal-950/75 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-30 sm:size-12 ${isSliding ? "pointer-events-none opacity-0" : "opacity-100"}`}
          disabled={images.length <= 1}
          onClick={showNextImage}
          style={{
            left:
              "calc(50% + var(--photo-width) / 2 - var(--photo-slant) / 2 + var(--photo-gap) / 2)",
          }}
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
    </section>
  );
}
