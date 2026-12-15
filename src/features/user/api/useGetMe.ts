import { getMe } from "@/features/user/api/getMe.api";
import { GetMeContract } from "@/features/user/api/getMe.contract";
import { useQuery } from "@tanstack/react-query";
import { AppError } from "@/shared/api/axios";

export function useGetMe() {
  return useQuery({
    queryKey: [GetMeContract.QUERY_KEY],
    queryFn: async () => {
      try {
        return await getMe();
      } catch (error) {
        if (error instanceof AppError && error.status === 401) return null;
        throw error;
      }
    },
    retryOnMount: false,
    refetchOnWindowFocus: false,
  });
}
