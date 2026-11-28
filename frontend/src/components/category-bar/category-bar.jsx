"use client";;
import { useCategory } from "@/hooks/useCategory";
import Image from "next/image";
import Link from "next/link";

export default function CategoryBar() {
  const { data: categories } = useCategory();

  return (
    <div className="flex gap-3.5 p-2.5 py-5 w-full overflow-x-auto scrollbar-none">
      {categories?.map((category) => {
        return (
          <Link
            href={`/products?category=${category?.slug}`}
            key={category?._id}
            className="flex flex-col items-center gap-1">
            <div className="w-15 h-15 rounded-full overflow-hidden">
              <Image
                src={category?.thumbnail}
                width={500}
                height={500}
                alt={category?._id}
                className="w-full h-full "
              />
            </div>
            <span className="text-foreground text-[12px]">
              {category?.title}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
