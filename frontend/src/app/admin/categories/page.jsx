"use client";;
import { AdminCategoryTable } from "@/components/table/category-table";
import { toast } from "@/components/ui/toast";
import { useCategory } from "@/hooks/useCategory";
import { useDeleteCategory } from "@/hooks/useCategoryAction";
import { useRouter } from "next/navigation";

export default function AdminCategories() {

  const router = useRouter();
  // GET ALL CATEGORIES
  const { data, isPending } = useCategory();

//    HANDLE UPDATE CATEGORY

const handleUpdateCategory = (categoryId) => {
  // Redirect to the update category page with the categoryId
  router.push(`/admin/categories/update/${categoryId}`);
}

//    HANDLE DELETE CATEGORY

    const { mutate: deleteCategoryMutate } = useDeleteCategory();

    const handleDeleteCategory = (categoryId) => {
      deleteCategoryMutate(categoryId, {
        onSuccess: () => {
          toast.add({
            title: "Category deleted successfully.",
            type: "success",
          });
        },
        onError: () => {
          toast.add({
            title: "Category not deleted.",
            type: "error",
          });
        },
      });
    };
  return (
    <div className="p-2.5 bg-white">
      <span className="block font-bold text-[1.3rem] sm:text-2xl mb-5 text-secondary-foreground">Categories</span>
      <AdminCategoryTable data={data} handleDeleteCategory={handleDeleteCategory} handleUpdateCategory={handleUpdateCategory}></AdminCategoryTable>
    </div>
  );
}
