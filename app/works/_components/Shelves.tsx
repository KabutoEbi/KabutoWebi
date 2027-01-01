"use client";

import { type CSSProperties, type PointerEvent, useRef, useState } from "react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import BackToStreetButton from "../../_components/BackToStreetButton";
import type { Work } from "../types";
import WorkCard from "./WorkCard";

function pageIndex(shelf: HTMLDivElement) {
  return shelf.clientWidth ? Math.round(shelf.scrollLeft / shelf.clientWidth) : 0;
}

const booksPerRow = 11;
const pageSize = booksPerRow * 3;

export default function Shelves({ works }: { works: readonly Work[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(works.length / pageSize);

  function goTo(index: number) {
    const shelf = viewport.current;
    if (shelf) shelf.scrollTo({ left: index * shelf.clientWidth });
  }

  // Touch devices scroll and snap natively. Only capture intentional mouse drags.
  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (pageCount > 1 && event.pointerType === "mouse" && event.button === 0) {
      dragStart.current = event.clientX + event.currentTarget.scrollLeft;
    }
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragStart.current === null || event.buttons !== 1) return;
    const shelf = event.currentTarget;
    const left = dragStart.current - event.clientX;
    if (!shelf.hasPointerCapture(event.pointerId)) {
      if (Math.abs(left - shelf.scrollLeft) < 6) return;
      shelf.setPointerCapture(event.pointerId);
      shelf.dataset.dragging = "true";
    }
    shelf.scrollLeft = left;
  }

  function resetDrag() {
    dragStart.current = null;
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const shelf = event.currentTarget;
    if (!shelf.dataset.dragging) return;
    delete shelf.dataset.dragging;
    goTo(pageIndex(shelf));
  }

  return (
    <>
      <div
        ref={viewport}
        className="shelf-viewport"
        style={{ "--books-per-row": booksPerRow } as CSSProperties}
        role="region"
        aria-label="作品の本棚"
        onScroll={({ currentTarget }) => {
          const index = pageIndex(currentTarget);
          setPage(Math.max(0, Math.min(index, pageCount - 1)));
        }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            goTo(page + (event.key === "ArrowLeft" ? -1 : 1));
          }
        }}
        onPointerDown={startDrag}
        onPointerUp={resetDrag}
        onPointerCancel={resetDrag}
        onPointerMove={moveDrag}
        onLostPointerCapture={finishDrag}
      >
        <div className="shelf-track">
          {Array.from({ length: pageCount }, (_, index) => (
            <section key={index} className="shelf-page" aria-label={`作品の本棚 ${index + 1} / ${pageCount}`}>
              {works.slice(index * pageSize, (index + 1) * pageSize).map(work => (
                <WorkCard key={work.id} work={work} />
              ))}
            </section>
          ))}
        </div>
      </div>
      <nav className="shelf-nav" aria-label="棚の移動">
        <BackToStreetButton />
        {pageCount > 1 && (
          <>
            <button aria-label="前の棚" disabled={page === 0} onClick={() => goTo(page - 1)}>
              <TbChevronLeft />
            </button>
            <span aria-live="polite">{page + 1} / {pageCount}</span>
            <button aria-label="次の棚" disabled={page === pageCount - 1} onClick={() => goTo(page + 1)}>
              <TbChevronRight />
            </button>
          </>
        )}
      </nav>
    </>
  );
}
