import { useMutation, useQueryClient } from "@tanstack/react-query";
import { GetMeContract } from "@/features/user/api/getMe.contract";
import { postCodeRequest } from "./postCode.request";

export function usePostCode() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: postCodeRequest,
    gcTime: 0,
    retry: false,
    onSuccess({ data }) {
      queryClient.setQueryData([GetMeContract.QUERY_KEY], {
        success: true,
        data: data.user,
      });
    },
  });
}
