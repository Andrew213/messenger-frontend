import { postCallReverse } from "@/features/auth/api/call/postCallReverse/postCallReverse.request";
import { useMutation } from "@tanstack/react-query";

export function usePostCallReverse() {
  return useMutation({
    mutationFn: (phoneNumber: string) => postCallReverse({ phoneNumber }),
  });
}
