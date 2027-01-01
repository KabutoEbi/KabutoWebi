import { useLayoutEffect, useRef, useState } from "react";

export function useSpineTitle(bookTitle: string) {
  const title = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const text = title.current;
    if (!text) return;
    const range = document.createRange();
    range.selectNodeContents(text);

    // Measure the glyphs against the fixed slot, including overflow above vertical text.
    const fitTitle = () => {
      text.style.removeProperty("font-size");
      const slot = text.getBoundingClientRect();
      if (!slot.width || !slot.height) return;
      let size = parseFloat(getComputedStyle(text).fontSize);
      while (size > 1) {
        const bounds = range.getBoundingClientRect();
        if (bounds.top >= slot.top && bounds.bottom <= slot.bottom && text.scrollWidth <= text.clientWidth) break;
        size -= 0.5;
        text.style.fontSize = `${size}px`;
      }
    };

    const observer = new ResizeObserver(fitTitle);
    observer.observe(text);
    return () => observer.disconnect();
  }, [bookTitle]);

  return title;
}

// Lay out the full description at the actual page width, including Japanese line breaks.
function findPageBreak(column: HTMLElement, description: string) {
  const sample = document.createElement("span");
  sample.style.cssText = "position:absolute; inset:0 0 auto; visibility:hidden";
  sample.textContent = description;
  column.append(sample);

  const lineHeight = parseFloat(getComputedStyle(column).lineHeight);
  const lines = Math.floor((column.clientHeight + 0.5) / lineHeight);
  const range = document.createRange();
  range.selectNodeContents(sample);
  const rects = Array.from(range.getClientRects());
  const overflow = rects.find(rect => rect.top > rects[0].top + (lines - 0.5) * lineHeight);

  // Find the first character on the next line without reflowing partial words.
  let end = description.length;
  if (overflow) {
    const text = sample.firstChild!;
    let start = 0;
    while (start < end) {
      const mid = Math.floor((start + end) / 2);
      range.setStart(text, mid);
      range.setEnd(text, mid + 1);
      if (range.getBoundingClientRect().top >= overflow.top) end = mid;
      else start = mid + 1;
    }
  }
  sample.remove();
  return end;
}

export function usePageBreak(description: string) {
  const paragraph = useRef<HTMLParagraphElement>(null);
  const [split, setSplit] = useState(description.length);

  useLayoutEffect(() => {
    const left = paragraph.current;
    if (!left) return;
    const observer = new ResizeObserver(() => {
      if (left.clientWidth) setSplit(findPageBreak(left, description));
    });
    observer.observe(left);
    return () => observer.disconnect();
  }, [description]);

  return { paragraph, split };
}
