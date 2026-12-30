"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import type { NormalizedReview, ReviewsPayload } from "@/types/review";

interface ReviewSliderProps {
  data: ReviewsPayload;
}

function renderStars(rating: number) {
  const count = Math.max(1, Math.min(5, Math.round(rating || 5)));
  return "★".repeat(count) + "☆".repeat(5 - count);
}

function getDailySeed(date: Date = new Date()): number {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const dateKey = `${year}-${month}-${day}`;

  let hash = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    hash ^= dateKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededShuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  let state = seed || 1;

  const nextRandom = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(nextRandom() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function ReviewSlider({ data }: ReviewSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ isDown: false, startX: 0, startScrollLeft: 0 });

  const allReviews = data.reviews ?? [];
  const totalReviewsCount = allReviews.length;

  const qualifyingReviews = useMemo<NormalizedReview[]>(() => {
    const filtered = allReviews
      .filter((rev) => Number(rev.rating ?? 0) > 3)
      .map((rev) => ({
        author: rev.author?.trim() || "Pelanggan Google Maps",
        rating: Number(rev.rating ?? 5),
        text: rev.text?.trim() || "",
      }));

    if (filtered.length > 0) return filtered;

    return [
      {
        author: "Pelanggan Poglar Jaya Motor",
        rating: 5,
        text: "Belum ada ulasan di atas bintang 3 yang ditampilkan.",
      },
    ];
  }, [allReviews]);

  const [displayedReviews, setDisplayedReviews] = useState<NormalizedReview[]>(() =>
    qualifyingReviews.slice(0, SITE_CONFIG.maxReviews)
  );

  useEffect(() => {
    const seed = getDailySeed(new Date());
    const ordered = seededShuffle(qualifyingReviews, seed).slice(
      0,
      SITE_CONFIG.maxReviews
    );
    setDisplayedReviews(ordered);
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [qualifyingReviews]);

  const totalSlides = displayedReviews.length;
  const ratingText = Number(data.rating || 5).toFixed(1);
  const badgeText =
    totalReviewsCount > 0
      ? `★ ${ratingText} (${totalReviewsCount})`
      : `★ ${ratingText}/5`;

  const goToSlide = (index: number) => {
    if (!trackRef.current || totalSlides === 0) return;
    const nextIndex = ((index % totalSlides) + totalSlides) % totalSlides;
    setActiveIndex(nextIndex);
    trackRef.current.scrollTo({
      left: nextIndex * trackRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    if (!trackRef.current || trackRef.current.clientWidth === 0) return;
    const idx = Math.round(
      trackRef.current.scrollLeft / trackRef.current.clientWidth
    );
    if (idx !== activeIndex && idx >= 0 && idx < totalSlides) {
      setActiveIndex(idx);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX,
      startScrollLeft: trackRef.current.scrollLeft,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || !trackRef.current) return;
    const walk = (e.pageX - dragState.current.startX) * 1.15;
    trackRef.current.scrollLeft = dragState.current.startScrollLeft - walk;
  };

  const handlePointerUp = () => {
    dragState.current.isDown = false;
    setIsDragging(false);
  };

  return (
    <aside
      aria-label="Ulasan Google Maps Poglar Jaya Motor"
      className="min-w-0 rounded-2xl border border-slate-200 border-t-[3px] border-t-orange-600 bg-white p-4 text-slate-900 shadow-[0_14px_30px_rgba(2,6,23,0.28)] sm:px-[18px]"
    >
      <div className="mb-2.5 flex items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="whitespace-nowrap text-[0.72rem] font-bold uppercase tracking-wider text-orange-600">
            Ulasan Google Maps
          </span>
          <span className="whitespace-nowrap rounded-full border border-orange-600/25 bg-orange-50 px-2 py-0.5 text-[0.72rem] font-bold text-orange-800">
            {badgeText}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            aria-label="Ulasan sebelumnya"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-900 transition-colors hover:border-orange-600/40 hover:bg-orange-50 hover:text-orange-600"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            aria-label="Ulasan berikutnya"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-900 transition-colors hover:border-orange-600/40 hover:bg-orange-50 hover:text-orange-600"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        aria-label="Geser kanan atau kiri untuk melihat ulasan"
        className={`no-scrollbar flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-0.5 ${
          isDragging ? "cursor-grabbing select-none" : "cursor-grab scroll-smooth"
        }`}
      >
        {displayedReviews.map((rev, idx) => {
          const hasText = Boolean(rev.text);
          return (
            <article
              key={`${rev.author}-${idx}`}
              className={`w-full shrink-0 snap-start rounded-lg border-l-[3px] border-l-orange-600 bg-slate-50 px-3 py-2.5 ${
                hasText ? "" : "flex min-h-[76px] flex-col justify-center"
              }`}
            >
              <div className="mb-1 flex items-center justify-between gap-2 text-[0.75rem] font-bold text-slate-900">
                <span className="truncate">{rev.author}</span>
                <span
                  className="shrink-0 whitespace-nowrap tracking-wider text-orange-600"
                  aria-label={`Rating ${rev.rating} dari 5`}
                >
                  {renderStars(rev.rating)}
                </span>
              </div>
              {hasText ? (
                <p className="text-[0.78rem] leading-relaxed text-slate-600">
                  {rev.text}
                </p>
              ) : (
                <span className="mt-1 inline-flex items-center gap-1.5 text-[0.74rem] italic text-slate-500">
                  Memberikan rating bintang tanpa komentar tertulis
                </span>
              )}
            </article>
          );
        })}
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5" aria-hidden="true">
          {displayedReviews.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Ke ulasan ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeIndex ? "w-4 bg-orange-600" : "w-1.5 bg-slate-300"
              }`}
            />
          ))}
        </div>
        <span className="text-[0.68rem] text-slate-500">
          {data.lastUpdated
            ? `Sinkronisasi terakhir: ${data.lastUpdated}`
            : "Geser kiri/kanan ulasan"}
        </span>
      </div>
    </aside>
  );
}