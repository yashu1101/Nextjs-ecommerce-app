// DELETE ACCOUNT HOOK

import { api } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useAccountDelete = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ password }) => {
      const res = await api.post("account/deleteAccount", {
        password,
      });
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["user"], null);
      queryClient.removeQueries({ queryKey: ["user"], exact: true });

      queryClient.removeQueries({ queryKey: ["cart"] });
      queryClient.removeQueries({ queryKey: ["wishlist"] });
      queryClient.removeQueries({ queryKey: ["orders"] });
      // console.log(data?.message);
    },

    onError: (error) => {
      console.log(error?.response?.data?.message || "Something went wrong!");
    },
  });
};
