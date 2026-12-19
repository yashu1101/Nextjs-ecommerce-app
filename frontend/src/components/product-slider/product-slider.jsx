"use client";
import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";
import React, { useRef, useState, useEffect, useCallback } from "react";

export default function ProductSlider({
  category = "",
  brand = "",
  sortBy = "",
  title,
  subtitle = "",

  actionLabel = "View All",
  onActionClick,
  className = "",
}) {

  const router = useRouter()
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [products, setProducts] = useState([]);

  const getAllProduct = async () => {
    const res = await api.get(`products?category=${category}&sortBy=${sortBy}`);
    setProducts(res?.data?.products);
  };

  useEffect(() => {
    getAllProduct();
  }, [category, brand, sortBy]);

  const updateScrollButtons = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [products, updateScrollButtons]);

  const handleScroll = (direction) => {
    const el = sliderRef.current;
    if (!el) return;

    const scrollAmount = Math.max(el.clientWidth * 0.8, 280);
    el.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (!products || products.length === 0) return null;

  const onProductClick = (productId) => {
    router.push(`/products/${productId}`);
  };

  return (
    <section className={`w-full py-6 ${className}`}>
      {/* Section Header */}
      <div className="mb-4 flex items-end justify-between gap-4 px-1">
        <div>
          {title && (
            <h2 className="capitalize text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onActionClick && (
            <button
              type="button"
              onClick={onActionClick}
              className="mr-1 cursor-pointer rounded-lg px-2.5 py-1.5 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50">
              {actionLabel} →
            </button>
          )}

          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
              canScrollLeft
                ? "cursor-pointer border-slate-300 bg-white text-slate-700 shadow-sm hover:border-slate-400 hover:bg-slate-50"
                : "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-300"
            }`}>
            ‹
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
              canScrollRight
                ? "cursor-pointer border-slate-300 bg-white text-slate-700 shadow-sm hover:border-slate-400 hover:bg-slate-50"
                : "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-300"
            }`}>
            ›
          </button>
        </div>
      </div>

      {/* Horizontal Product Track */}
      <div
        ref={sliderRef}
        onScroll={updateScrollButtons}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.map((product, index) => {
          const id = product._id || product.id || index;
          const imageSrc = product?.thumbnail;
          const price = Number(product.price || 0);

          return (
            <div
              key={id}
              onClick={() => onProductClick?.(product?._id)}
              className="group flex w-44 shrink-0 cursor-pointer snap-start flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:w-56">
              <div>
                {/* Product Image Container */}
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={imageSrc}
                    alt={product.title || product.name || "Product"}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Title & Category */}
                <div className="mt-3">
                  {product.category && (
                    <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
                      {product.category}
                    </p>
                  )}
                  <h3 className="capitalize mt-0.5 line-clamp-2 text-sm font-semibold text-slate-800 group-hover:text-indigo-600">
                    {product.title }
                  </h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
