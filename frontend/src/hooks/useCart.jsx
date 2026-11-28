import { api } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";


export const useCart = () => {
  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await api.get("cart");
      return res?.data?.products;
    },
    staleTime: 5 * 60 * 1000,
    // refetchOnMount: true,
    
  });
};
