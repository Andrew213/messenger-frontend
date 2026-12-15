import { postCallRequest } from "@/features/auth/api/otp/postCall";
import { useMutation } from "@tanstack/react-query";

export function usePostCall() {
  return useMutation({
    mutationFn: (phoneNumber: string) => postCallRequest({ phoneNumber }),
  });
}
