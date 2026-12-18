import { api } from "@/lib/axios";
import { useMutation } from "@tanstack/react-query";


// OTP SEND HOOK

export const useOtpSender = () => {
  return useMutation({
    mutationFn: async ({ email }) => {
      const res = await api.post("auth/send-otp", {
        email,
      });

      return res?.data;
    },
    onSuccess: (data) => {
      console.log(data?.message || "OTP Send.");
    },

    onError: (error) => {
      console.log(error?.response?.data?.message || "Something went wrong!");
    },
  });
};

// OTP VERIFY HOOK

export const useOtpVerifier = () => {
  return useMutation({
    mutationFn: async ({ email, otp }) => {
      const res = await api.post("auth/verify-otp", {
        email: email,
        userOtp: otp,
      });

      return res?.data;
    },
    onSuccess: (data) => {
      console.log(data?.message || "OTP Verified.");
    },

    onError: (error) => {
      console.log(error?.response?.data?.message || "Something went wrong!");
    },
  });
};

// RESET PASSWORD HOOK

export const useSetPassword = () => {
  return useMutation({
    mutationFn: async ({ email, password }) => {
      const res = await api.patch("auth/reset-password", {
        email: email,
        password: password,
      });

      return res?.data;
    },
    onSuccess: (data) => {
      console.log(data?.message || "Password reseted.");
    },

    onError: (error) => {
      console.log(error?.response?.data?.message || "Something went wrong!");
    },
  });
};
