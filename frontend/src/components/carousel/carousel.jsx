"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import image_1 from "@/assets/carousel/image-1.jpg";
import image_2 from "@/assets/carousel/image-2.jpg";
import image_3 from "@/assets/carousel/image-3.jpg";
import image_4 from "@/assets/carousel/image-4.jpg";

export default function Carousel({
  slides = [
    {
      id: 1,
      image: image_1,
      subtitle: "Discover modern everyday essentials",
    },
    {
      id: 2,
      image: image_2,
      title: "Studio Acoustics",
      subtitle: "Engineered for pure audio clarity",
    },
    {
      id: 3,
      image: image_3,
      title: "Minimal Accents",
      subtitle: "Timeless designs built for daily wear",
    },
    {
      id: 4,
      image: image_4,
      title: "Minimal Accents",
      subtitle: "Timeless designs built for daily wear",
    },
  ],
  autoPlayInterval = 4000,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Auto-play setup with pause-on-hover
  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    timerRef.current = setInterval(() => {
      nextSlide();
    }, autoPlayInterval);

    return () => clearInterval(timerRef.current);
  }, [currentIndex, isPaused, slides.length, autoPlayInterval]);

  if (!slides || slides.length === 0) return null;

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-transparent bg-transparent select-none group  sm:p-2.5"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}>
      {/* Aspect Ratio Container for Landscape Banner (16:9 on mobile, ~21:9 on desktop) */}
      <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden">
        {/* Slides Track */}
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {slides.map((slide, index) => (
            <div
              key={slide.id || index}
              className="relative h-full w-full flex-shrink-0">
              <Image
                src={slide.image}
                alt={slide.title || `Slide ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover object-center"
              />

              {/* Dark Gradient Overlay for Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent" />

              {/* Slide Content */}
              {(slide.title || slide.subtitle) && (
                <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 max-w-md space-y-1 sm:space-y-2 text-white">
                  {slide.title && (
                    <h2 className="text-xl sm:text-3xl font-bold tracking-tight">
                      {slide.title}
                    </h2>
                  )}
                  {slide.subtitle && (
                    <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2">
                      {slide.subtitle}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next Navigation Buttons */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-neutral-900/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-neutral-900/10 hover:scale-105 active:scale-95">
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-neutral-900/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-neutral-900/10 hover:scale-105 active:scale-95">
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      {/* Indicator Dots */}
      <div className="absolute bottom-3 right-4 sm:bottom-5 sm:right-6 flex items-center gap-1.5 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? "w-6 bg-white"
                : "w-1.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
