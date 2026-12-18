
import { api } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// ADD CATEGORY
export const useAddCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const res = await api.post("categories", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["category"]);
      console.log("Category added.");
    },
    onError: (error) =>
      console.log(error?.response?.data?.message || "Category not added."),
  });
};
// UPDATE CATEGORY
export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({categoryId, data}) => {
      const res = await api.put(`categories/${categoryId}`, data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["category"]);
      console.log("Category updated.");
    },
    onError: (error) =>
      console.log(error?.response?.data?.message || "Category not updated."),
  });
};

// DELETE CATEGORY
export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (categoryId) => {
      const res = await api.delete(`categories/${categoryId}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["category"]);
      console.log("Category deleted.");
    },
    onError: (error) =>
      console.log(error?.response?.data?.message || "Category not deleted."),
  });
};
