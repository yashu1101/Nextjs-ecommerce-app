"use client";
import { useContext, useEffect, useRef, useState } from "react";
import { ProductContext } from "@/Context/ProductsContext";
import { api } from "@/lib/axios";


export const FilterBar = ({ category }) => {
  const [brands, setBrands] = useState([]);
  const [colors, setColors] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [brandDropdownOpen, setBrandDropdownOpen] = useState(false);
  const [colorDropdownOpen, setColorDropdownOpen] = useState(false);
  const [brandDropdownPos, setBrandDropdownPos] = useState({ top: 0, left: 0 });
  const [colorDropdownPos, setColorDropdownPos] = useState({ top: 0, left: 0 });

  const brandDropdownRef = useRef(null);
  const brandBtnRef = useRef(null);
  const colorDropdownRef = useRef(null);
  const colorBtnRef = useRef(null);

  const {
    getAllProduct,
    checkedBrands,
    checkedColors,
    selectedOption,
    selectedPrice,
    setCheckedBrands,
    setCheckedColors,
    setSelectedOption,
    setSelectedPrice,
  } = useContext(ProductContext);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        brandDropdownRef.current &&
        !brandDropdownRef.current.contains(e.target)
      ) {
        setBrandDropdownOpen(false);
      }
      if (
        colorDropdownRef.current &&
        !colorDropdownRef.current.contains(e.target)
      ) {
        setColorDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOnSelect = (e) => setSelectedOption(e.target.value);
  const handlePriceChange = (e) => setSelectedPrice(e.target.value);

  // Brand handlers
  const handleBrandCheck = (brand) => {
    setCheckedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  };
  const clearBrands = () => setCheckedBrands([]);

  const toggleBrandDropdown = () => {
    if (!brandDropdownOpen && brandBtnRef.current) {
      const rect = brandBtnRef.current.getBoundingClientRect();
      setBrandDropdownPos({
        top: rect.bottom + window.scrollY + 6,
        left: rect.left + window.scrollX,
      });
    }
    setBrandDropdownOpen((prev) => !prev);
    setColorDropdownOpen(false);
  };

  // Color handlers
  const handleColorCheck = (color) => {
    setCheckedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color],
    );
  };
  const clearColors = () => setCheckedColors([]);

  const toggleColorDropdown = () => {
    if (!colorDropdownOpen && colorBtnRef.current) {
      const rect = colorBtnRef.current.getBoundingClientRect();
      setColorDropdownPos({
        top: rect.bottom + window.scrollY + 6,
        left: rect.left + window.scrollX,
      });
    }
    setColorDropdownOpen((prev) => !prev);
    setBrandDropdownOpen(false);
  };

  const getBrands = async () => {
    try {
      const res = await api.get(
        `products/filter?category=${category}&type=brand`,
      );
      setBrands(res?.data?.options || []);
    } catch (error) {
      console.log(error?.response?.data?.message || "Something went wrong!");
    }
  };

  const getColors = async () => {
    try {
      const res = await api.get(
        `products/filter?category=${category}&type=color`,
      );
      setColors(res?.data?.options || []);
    } catch (error) {
      console.log(error?.response?.data?.message || "Something went wrong!");
    }
  };

  useEffect(() => {
    getBrands();
    getColors();
  }, [category]);

  

  const ChevronIcon = ({ open }) => (
    <svg
      className={`w-3.5 h-3.5 text-gray-500 shrink-0 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );

  // Common select style with custom SVG chevron
  const selectStyle =
    "appearance-none bg-gray-50 border-[1.5px] border-gray-300 rounded-lg py-2 pl-3 pr-8 text-[13px] font-medium text-gray-700 cursor-pointer whitespace-nowrap min-w-[120px] transition-all duration-200 hover:border-gray-400 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 max-sm:text-xs max-sm:py-[7px] max-sm:pl-2.5 max-sm:pr-7 max-sm:min-w-[100px] bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")] bg-no-repeat bg-[right_10px_center]";

  // Button trigger style for dropdowns
  const triggerStyle = (isOpen) =>
    `appearance-none bg-gray-50 border-[1.5px] rounded-lg py-2 px-3 text-[13px] font-medium text-gray-700 cursor-pointer whitespace-nowrap min-w-[130px] flex items-center justify-between gap-2 transition-all duration-200 hover:border-gray-400 focus:outline-none max-sm:text-xs max-sm:py-[7px] max-sm:px-2.5 max-sm:min-w-[100px] ${
      isOpen ? "border-indigo-600 ring-4 ring-indigo-500/10" : "border-gray-300"
    }`;

  return (
    <div className="w-full bg-transparent  z-30  relative after:max-sm:content-[''] after:max-sm:absolute after:max-sm:top-0 after:max-sm:right-0 after:max-sm:h-full after:max-sm:w-8 after:max-sm:from-transparent after:max-sm:to-white/90 after:max-sm:pointer-events-none rounded-full">
      <div className="flex flex-row items-center gap-2.5  overflow-x-auto overflow-y-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {/* Sort */}
        <div className="shrink-0 relative">
          <select
            className={selectStyle}
            value={selectedOption}
            onChange={handleOnSelect}>
            <option value="">Sort By</option>
            <option value="New">Newest</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
          </select>
        </div>

        {/* Price */}
        <div className="shrink-0 relative">
          <select
            className={selectStyle}
            value={selectedPrice}
            onChange={handlePriceChange}>
            <option value="">Price</option>
            <option value="100-1000">₹100 – ₹1,000</option>
            <option value="1000-5000">₹1,000 – ₹5,000</option>
            <option value="5000-15000">₹5,000 – ₹15,000</option>
          </select>
        </div>

        {/* Color Dropdown */}
        <div className="shrink-0 relative" ref={colorDropdownRef}>
          <button
            ref={colorBtnRef}
            className={triggerStyle(colorDropdownOpen)}
            onClick={toggleColorDropdown}
            type="button">
            <span>
              {checkedColors.length > 0
                ? `Color (${checkedColors.length})`
                : "Color"}
            </span>
            <ChevronIcon open={colorDropdownOpen} />
          </button>

          {colorDropdownOpen && (
            <div
              className="bg-white border-[1.5px] border-gray-200 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.1)] min-w-[200px] animate-[fadeIn_0.18s_ease]"
              style={{
                position: "fixed",
                top: colorDropdownPos.top,
                left: colorDropdownPos.left,
                zIndex: 9999,
              }}>
              {checkedColors.length > 0 && (
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-gray-100 text-xs text-gray-500">
                  <span>{checkedColors.length} selected</span>
                  <button
                    className="text-indigo-600 font-semibold text-xs py-0.5 px-1 rounded hover:bg-indigo-50 transition-colors"
                    onClick={clearColors}
                    type="button">
                    Clear
                  </button>
                </div>
              )}
              <div className="max-h-[220px] overflow-y-auto py-1.5 [scrollbar-width:thin]">
                {colors.length === 0 ? (
                  <p className="px-3.5 py-3 text-[13px] text-gray-400 m-0">
                    No colors available
                  </p>
                ) : (
                  colors.map((color, index) => (
                    <label
                      key={index}
                      className="flex items-center gap-2.5 px-3.5 py-2 cursor-pointer transition-colors text-[13.5px] text-gray-700 hover:bg-indigo-50/50 select-none">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600 shrink-0"
                        checked={checkedColors.includes(color)}
                        onChange={() => handleColorCheck(color)}
                        value={color}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/15 inline-block"
                        style={{ backgroundColor: color.toLowerCase() }}
                      />
                      <span className="truncate whitespace-nowrap">
                        {color}
                      </span>
                    </label>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Brand Dropdown */}
        <div className="shrink-0 relative" ref={brandDropdownRef}>
          <button
            ref={brandBtnRef}
            className={triggerStyle(brandDropdownOpen)}
            onClick={toggleBrandDropdown}
            type="button">
            <span>
              {checkedBrands.length > 0
                ? `Brands (${checkedBrands.length})`
                : "Brand"}
            </span>
            <ChevronIcon open={brandDropdownOpen} />
          </button>

          {brandDropdownOpen && (
            <div
              className="bg-white border-[1.5px] border-gray-200 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.1)] min-w-[200px] animate-[fadeIn_0.18s_ease]"
              style={{
                position: "fixed",
                top: brandDropdownPos.top,
                left: brandDropdownPos.left,
                zIndex: 9999,
              }}>
              {checkedBrands.length > 0 && (
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-gray-100 text-xs text-gray-500">
                  <span>{checkedBrands.length} selected</span>
                  <button
                    className="text-indigo-600 font-semibold text-xs py-0.5 px-1 rounded hover:bg-indigo-50 transition-colors"
                    onClick={clearBrands}
                    type="button">
                    Clear
                  </button>
                </div>
              )}
              <div className="max-h-[220px] overflow-y-auto py-1.5 [scrollbar-width:thin]">
                {brands.length === 0 ? (
                  <p className="px-3.5 py-3 text-[13px] text-gray-400 m-0">
                    No brands available
                  </p>
                ) : (
                  brands.map((brand, index) => (
                    <label
                      key={index}
                      className="flex items-center gap-2.5 px-3.5 py-2 cursor-pointer transition-colors text-[13.5px] text-gray-700 hover:bg-indigo-50/50 select-none">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600 shrink-0"
                        checked={checkedBrands.includes(brand)}
                        onChange={() => handleBrandCheck(brand)}
                        value={brand}
                      />
                      <span className="truncate whitespace-nowrap">
                        {brand}
                      </span>
                    </label>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
