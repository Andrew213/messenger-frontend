import { getMe } from "@/features/auth/api/user/getMe.api";
import { GetMeContract } from "@/features/auth/api/user/getMe.contract";
import { useQuery } from "@tanstack/react-query";

export function useGetMe() {
  return useQuery({
    queryKey: [GetMeContract.QUERY_KEY],
    queryFn: getMe,
  });
}
