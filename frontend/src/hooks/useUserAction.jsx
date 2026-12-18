import { api } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// UPDATE ROLE
export const useUpdateUserRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId) => {
      const res = await api.patch("users/role/update", {
        userId: userId,
      });

      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["allUser"]);
      console.log("Role updated.");
    },
    onError: (error) =>
      console.log(error?.response?.data?.message || "Role not updated."),
  });
};

//  DELETE USER

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId) => {
      const res = await api.delete(`users/${userId}`);

      return res.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries(["allUser"]);
      console.log("User deleted.");
    },
    onError: (error) =>
      console.log(error?.response?.data?.message || "User not deleted."),
  });
};
