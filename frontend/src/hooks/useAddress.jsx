import { api } from "@/lib/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ADD ADDRESS HOOK 
export const useAddAddress = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      fullname,
      phone,
      addressLine,
      city,
      state,
      pincode,
    }) => {
      const res = await api.post("checkout/address", {
        fullname,
        phone,
        addressLine,
        city,
        state,
        pincode,
      });
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["address"] });
      console.log(data?.message);
    },

    onError: (error) => {
      console.log(error?.response?.data?.message || "Somthing went wrong!");
    },
  });
};

// UPDATE ADDRESS HOOK 

export const useUpdateAddress = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      fullname,
      phone,
      addressLine,
      city,
      state,
      pincode,
    }) => {
      const res = await api.patch("checkout/address/update", {
        fullname,
        phone,
        addressLine,
        city,
        state,
        pincode,
      });
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["address"] });
      console.log(data?.message);
    },

    onError: (error) => {
      console.log(error?.response?.data?.message || "Somthing went wrong!");
    },
  });
};



// GET ADDRESS HOOK 
export const useGetAddress = () => {
  return useQuery({
    queryKey: ["address"],
    queryFn: async () => {
      const res = await api.get("checkout/address");
      return res?.data?.address;
    },
    staleTime: 5 * 60 * 1000,
    // refetchOnMount: true,
  });
};
