import { ShowProduct } from "@/components/show-product";
import { api } from "@/lib/axios";

export default async function Products() {
  let products;

  try {
    const res = await api.get("products");
    products = res.data;
  } catch (error) {
    console.log(error.message || "Something went wrong");
  }



  return <ShowProduct initialData={products}></ShowProduct>;
}
