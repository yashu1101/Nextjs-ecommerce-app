"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAddProduct, useUpdateProduct } from "@/hooks/useProductAction";
import { useCategory } from "@/hooks/useCategory";
import { useSingleProduct } from "@/hooks/useProduct";
import { toast } from "@/components/ui/toast";

export default function UpdateProductForm() {
  const params = useParams();
  const router = useRouter();
  const productId = params?.productId;
  const isEditMode = Boolean(productId);

  const { mutate: addProductMutate, isPending: addProductPending } =
    useAddProduct();
  const { mutate: updateProductMutate, isPending: updateProductPending } =
    useUpdateProduct();

  const { data: categories } = useCategory();
  const { data: product, isLoading: isProductLoading } = useSingleProduct(
    productId,
    isEditMode,
  );

  const [formData, setFormData] = useState({
    title: "",
    thumbnail: null,
    brand: "",
    price: "",
    category: "",
    color: "",
    stock: "",
   
    description: "",
    specifications: [],
  });

  const [thumbnailPreview, setThumbnailPreview] = useState(null);

  useEffect(() => {
    if (product) {
      setFormData({
        title: product?.title || "",
        thumbnail: null,
        brand: product?.brand || "",
        price: product?.price ?? "",
        category: product?.category?.slug || product?.category || "",
        color: product?.color || "",
        stock: product?.stock ?? "",
      
        description: product?.description || "",
        specifications: Array.isArray(product?.specifications)
          ? product.specifications
          : [],
      });

      setThumbnailPreview(product?.thumbnail || null);
    }
  }, [product]);

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const addSpecification = () => {
    setFormData((prev) => ({
      ...prev,
      specifications: [...prev.specifications, { key: "", value: "" }],
    }));
  };

  const handleSpecChange = (index, field, val) => {
    setFormData((prev) => {
      const updatedSpecs = prev.specifications.map((spec, i) =>
        i === index ? { ...spec, [field]: val } : spec,
      );
      return { ...prev, specifications: updatedSpecs };
    });
  };

  const removeSpec = (index) => {
    setFormData((prev) => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== index),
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
      if (key !== "specifications" && key !== "thumbnail") {
        data.append(key, formData[key]);
      }
    });

    data.append("specifications", JSON.stringify(formData.specifications));

    if (formData.thumbnail) {
      data.append("thumbnail", formData.thumbnail);
    }

    if (isEditMode) {
      updateProductMutate(
        { productId, updateData: data },
        {
          onSuccess: () => {
            toast.add({
            title: "Product updated successfully.",
            type: "success",
          })
            router.push("/admin/products");
          },
        },
      );
    } else {
      addProductMutate(data, {
        onSuccess: () => {
          toast.add({
            title: "Product added successfully.",
            type: "success",
          })
          router.push("/admin/products");
        },
      });
    }
  };

  const isSubmitting = addProductPending || updateProductPending;

  return (
    <div className="min-h-screen bg-neutral-100 px-4 py-8">
      <div className="mx-auto w-full max-w-2xl rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-neutral-900">
          {isEditMode ? "Update Product" : "Add New Product"}
        </h1>

        {isEditMode && isProductLoading ? (
          <div className="py-10 text-center text-sm text-neutral-500">
            Loading product details...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-neutral-800">
                Product Title *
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

            {/* Brand & Price */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-neutral-800">
                  Brand *
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-neutral-800">
                  Price *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
                />
              </div>
            </div>

            {/* Category & Color */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-neutral-800">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10">
                  <option value="">Select</option>
                  {categories?.map((cat) => (
                    <option key={cat._id} value={cat.slug}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-neutral-800">
                  Color *
                </label>
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
                />
              </div>
            </div>

            {/* Stock & Rating */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-neutral-800">
                  Stock *
                </label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
                />
              </div>

              
            </div>

            {/* Specifications Section */}
            <div className="space-y-3 rounded-lg border border-neutral-200 bg-neutral-50/70 p-4">
              <label className="block text-sm font-medium text-neutral-800">
                Specifications
              </label>

              {formData.specifications.map((spec, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    placeholder="Feature (e.g. RAM)"
                    value={spec.key}
                    onChange={(e) =>
                      handleSpecChange(index, "key", e.target.value)
                    }
                    className="w-full flex-1 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-900"
                  />
                  <input
                    type="text"
                    placeholder="Detail (e.g. 16GB)"
                    value={spec.value}
                    onChange={(e) =>
                      handleSpecChange(index, "value", e.target.value)
                    }
                    className="w-full flex-1 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-900"
                  />
                  <button
                    type="button"
                    onClick={() => removeSpec(index)}
                    aria-label="Remove specification"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-lg font-medium text-red-600 transition hover:bg-red-100">
                    ×
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={addSpecification}
                className="inline-flex items-center rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100">
                + Add Specification
              </button>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-neutral-800">
                Description *
              </label>
              <textarea
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleInputChange}
                required
                className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting
                  ? isEditMode
                    ? "Updating Product..."
                    : "Adding Product..."
                  : isEditMode
                    ? "Update Product"
                    : "Add Product"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

