import { api } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const useAllUser = () => {
  return useQuery({
    queryKey: ["allUser"],
    queryFn: async () => {
      const res = await api.get("users");
      return res?.data;
    },

    staleTime: 60 * 1000 * 5,
  });
};
