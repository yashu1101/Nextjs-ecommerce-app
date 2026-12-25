"use client";
import { AdminProductTable } from "@/components/table/product-table";
import { toast } from "@/components/ui/toast";
import { useProduct } from "@/hooks/useProduct";
import { useDeleteProduct } from "@/hooks/useProductAction";
import { useRouter } from "next/navigation";

export default function AdminProducts() {

  const router = useRouter();
  // GET ALL PRODUCT
  const { data, isPending } = useProduct({
    search: "",
  });

  //  HANDLE UPDATE PRODUCT
const handleUpdateProduct = (productId) => {
  // Redirect to the update product page with the productId
  router.push(`/admin/products/update/${productId}`);
}

  //  HANDLE DELETE PRODUCT

  const { mutate: deleteProductMutate } = useDeleteProduct();

  const handleDeleteProduct = (productId) => {
    deleteProductMutate(productId, {
      onSuccess: () => {
        toast.add({
          title: "Product deleted successfully.",
          type: "success",
        });
      },
      onError: () => {
        toast.add({
          title: "Product not deleted.",
          type: "error",
        });
      },
    });
  };
  return (
    <div className="p-2.5 bg-white">
      <span className="block font-bold text-[1.3rem] sm:text-2xl mb-5 text-secondary-foreground">Products</span>
      <AdminProductTable
        data={data}
        handleDeleteProduct={handleDeleteProduct}
        handleUpdateProduct={handleUpdateProduct}
      ></AdminProductTable>
    </div>
  );
}
