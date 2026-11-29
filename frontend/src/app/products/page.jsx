import { ShowProduct } from "@/components/show-product";
import { api } from "@/lib/axios";
import { Suspense } from "react";

export default async function Products() {
  let products;

  try {
    const res = await api.get("products");
    products = res.data;
  } catch (error) {
    console.log(error.message || "Something went wrong");
  }

  return (
    <Suspense>
      <ShowProduct initialData={products}></ShowProduct>;
    </Suspense>
  );
}
