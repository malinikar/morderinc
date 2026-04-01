"use client";

import { useRef, useCallback, useState, useEffect } from "react";
import { basicsCards } from "@/constants";

const CARD_W = "min(80vw, 640px)";
const SIDE_PAD = "max(16px, calc((100vw - min(80vw, 640px)) / 2))";
const GAP = 24; // px, must match the gap-6 class

export default function BasicsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [activeIndex, setActiveIndex] = useState(0);

  // Centre first card on mount without animation
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    // scrollLeft = 0 already centres the first card because of symmetric padding
    el.scrollLeft = 0;
  }, []);

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    if (!card) return;
    const stride = card.offsetWidth + GAP;
    setActiveIndex(Math.round(el.scrollLeft / stride));
  }, []);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el) return;
    drag.current = { active: true, startX: e.pageX, scrollLeft: el.scrollLeft };
    el.style.cursor = "grabbing";
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!drag.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    el.scrollLeft = drag.current.scrollLeft - (e.pageX - drag.current.startX);
  }, []);

  const stopDrag = useCallback(() => {
    drag.current.active = false;
    if (trackRef.current) trackRef.current.style.cursor = "grab";
  }, []);

  const scrollTo = useCallback((index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    if (!card) return;
    el.scrollTo({ left: index * (card.offsetWidth + GAP), behavior: "smooth" });
  }, []);

  return (
    <section id="basics" className="bg-black overflow-hidden">
      <div className="py-4 text-center" style={{ backgroundColor: "var(--pink)" }}>
        <h2 className="chelsea text-2xl font-semibold tracking-wide">Know the Basics</h2>
      </div>

      <div
        ref={trackRef}
        className="carousel-track overflow-x-scroll select-none py-10"
        style={{
          cursor: "grab",
          paddingLeft: SIDE_PAD,
          paddingRight: SIDE_PAD,
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
        }}
        onScroll={onScroll}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
      >
        <div className="flex gap-6" style={{ width: "max-content" }}>
          {basicsCards.map((card) => (
            <div
              key={card.id}
              data-card
              className="basics-card relative overflow-hidden"
              style={{
                width: CARD_W,
                scrollSnapAlign: "center",
                scrollSnapStop: "always",
                flexShrink: 0,
                display: "grid",
                gridTemplateRows: "auto 1fr",
              }}
            >
              {/* Added glow */}
              <div
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 65% 25%, rgba(80,80,255,0.5), transparent 55%)",
                }}
              />
              {/* Title */}
              <div className="relative px-5 pt-5 pb-3">
                <h3 className="chelsea text-base font-bold leading-snug">
                  {card.titleParts.map((part, i) =>
                    part.underline ? (
                      <span key={i} className="underline underline-offset-4 decoration-white/70">
                        {part.text}
                      </span>
                    ) : (
                      <span key={i}>{part.text}</span>
                    )
                  )}
                </h3>
              </div>
              <div
                className={`relative flex gap-4 px-5 pb-5 items-start ${
                  card.imageRight ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt=""
                  draggable={false}
                  className="w-40 h-40 object-cover rounded-xl shrink-0 pointer-events-none"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5 text-sm text-white/75 leading-relaxed">
                  {card.body && <p>{card.body}</p>}
                  {card.bullets && (
                    <ul className="space-y-1">
                      {card.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="shrink-0 mt-0.5" style={{ color: "var(--pink)" }}>•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 pb-8">
        {basicsCards.map((card, i) => (
          <button
            key={card.id}
            onClick={() => scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="h-2 rounded-full transition-all duration-300"
            style={{
              width: i === activeIndex ? "2rem" : "0.5rem",
              backgroundColor: i === activeIndex ? "var(--pink)" : "rgba(255,255,255,0.25)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
