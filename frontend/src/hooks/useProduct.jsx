import { api } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

// FETCH PRODUCTS
export const useProduct = ({
  search = "",
  category = "",
  selectedOption = "",
  checkedBrands = [],
  checkedColors = [],
  selectedPrice = "",
  currentPage = 1,
  initialData,
}) => {
  const getAllProduct = async () => {
    const res = await api.get(
      `products?search=${search}&category=${category}&brand=${checkedBrands.join(",")}&color=${checkedColors.join(",")}&sortBy=${selectedOption}&price=${selectedPrice}&page=${currentPage}&limit=10`,
    );
    return res?.data;
  };

  // Check karo ki kya user default/initial page par hi hai
  const isDefaultState =
    !search &&
    !category &&
    !selectedOption &&
    checkedBrands.length === 0 &&
    checkedColors.length === 0 &&
    !selectedPrice &&
    currentPage === 1;

  return useQuery({
    queryKey: [
      "products",
      search,
      category,
      selectedOption,
      checkedBrands,
      checkedColors,
      selectedPrice,
      currentPage,
    ],
    queryFn: getAllProduct,
    staleTime: 60 * 1000 * 5,
    // Agar koi search ya filter laga hai, toh initialData mat do:
    initialData: isDefaultState ? initialData : undefined,
    placeholderData: (previousData) => previousData,
  });
};
// FETCH SINGLE PRODUCTS
export const useSingleProduct = (productId, enabled) => {
  return useQuery({
    queryKey: ["singleProduct", productId],
    queryFn: async () => {
      const res = await api.get(`products/${productId}`);
      return res.data;
    },

    enabled: enabled && !!productId,
  });
};
