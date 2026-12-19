"use client";
import { useProduct } from "@/hooks/useProduct";
import { ProductCard } from "./card/product-card";
import { SearchBar } from "./search-bar/search-bar";
import { FilterBar } from "./filter-bar/filter-bar";
import LoadingScreen from "./loader/loading-screen";
import { useContext } from "react";
import { ProductContext } from "@/Context/ProductsContext";
import { useSearchParams } from "next/navigation";

export function ShowProduct({ initialData }) {
  const params = useSearchParams();

  const search = params.get("search") || "";
  const category = params.get("category") || "";
  //  CONTEXT FOR PRODUCT FILTER
  const { checkedBrands, checkedColors, selectedOption, selectedPrice } =
    useContext(ProductContext);

  // FETCH PRODUCTS

  const { data, isPending } = useProduct({
    category,
    search,
    checkedBrands,
    checkedColors,
    selectedOption,
    selectedPrice,
    initialData,
  });

  // console.log(data);

  return (
    <div>
      <div className=" flex flex-col gap-1.5 bg-[linear-gradient(180deg,#c8e300,transparent)] p-3 fixed top-0 left-0  right-0 z-50">
        <SearchBar></SearchBar>
        <FilterBar category={category}></FilterBar>
      </div>
      {isPending ? (
        <LoadingScreen />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 sm:gap-3 p-2 pt-30">
          {data?.products?.map((product) => {
            return (
              <ProductCard
                key={product._id}
                id={product._id}
                title={product.title}
                brand={product.brand}
                thumbnail={product?.thumbnail}
                description={
                  product?.description?.length > 40
                    ? `${product.description.slice(0, 40)}...`
                    : product?.description || ""
                }
                price={product?.price}></ProductCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
