"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAddProduct, useUpdateProduct } from "@/hooks/useProductAction";
import { useCategory } from "@/hooks/useCategory";
import { useSingleProduct } from "@/hooks/useProduct";
import { toast } from "@/components/ui/toast";
import { useAddCategory, useUpdateCategory } from "@/hooks/useCategoryAction";

export default function CategoryForm() {
  const params = useParams();
  const router = useRouter();
  const categoryId = params?.categoryId;
  const isEditMode = Boolean(categoryId);

  const { mutate: addCategoryMutate, isPending: addCategoryPending } =
    useAddCategory();
  const { mutate: updateCategoryMutate, isPending: updateCategoryPending } =
    useUpdateCategory();

  const [formData, setFormData] = useState({
    title: "",
    thumbnail: null,
  });

  const [thumbnailPreview, setThumbnailPreview] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormData((prev) => ({ ...prev, thumbnail: file }));

    const reader = new FileReader();
    reader.onloadend = () => {
      setThumbnailPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      if (key !== "thumbnail") {
        data.append(key, formData[key]);
      }
    });

    if (formData.thumbnail) {
      data.append("thumbnail", formData.thumbnail);
    }

    if (isEditMode) {
      updateCategoryMutate(
        { categoryId, updateData: data },
        {
          onSuccess: () => {
            toast.add({
              title: "Category updated successfully.",
              type: "success",
            });
            router.push("/admin/categories");
          },
        },
      );
    } else {
      addCategoryMutate(data, {
        onSuccess: () => {
          toast.add({
            title: "Category added successfully.",
            type: "success",
          });
          router.push("/admin/categories");
        },
      });
    }
  };

  const isSubmitting = addCategoryPending || updateCategoryPending;

  return (
    <div className="min-h-screen bg-neutral-100 px-4 py-8">
      <div className="mx-auto w-full max-w-2xl rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-neutral-900">
          {isEditMode ? "Update Category" : "Add New Category"}
        </h1>

        {isEditMode ? (
          <div className="py-10 text-center text-sm text-neutral-500">
            Loading category details...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-neutral-800">
                Category Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
              />
            </div>

            {/* Thumbnail Upload & Preview */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-neutral-800">
                Thumbnail Image *
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                required={!isEditMode}
                className="w-full cursor-pointer rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2 text-sm text-neutral-700 file:mr-3 file:rounded-md file:border-0 file:bg-neutral-900 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-neutral-800"
              />

              {thumbnailPreview && (
                <div className="mt-2 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 p-2">
                  <img
                    src={thumbnailPreview}
                    alt="preview"
                    className="max-h-52 w-full rounded-md object-contain"
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting
                  ? isEditMode
                    ? "Updating Category..."
                    : "Adding Category..."
                  : isEditMode
                    ? "Update Category"
                    : "Add Category"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
