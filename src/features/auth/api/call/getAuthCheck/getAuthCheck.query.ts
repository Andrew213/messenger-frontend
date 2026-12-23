import { getAuthCheckContract } from "@/features/auth/api/call/getAuthCheck/getAuthCheck.contract";
import { getAuthCheckRequest } from "@/features/auth/api/call/getAuthCheck/getAuthCheck.request";
import { VerificationStatus } from "@/features/auth/VerificationStatus";
import { useQuery } from "@tanstack/react-query";

export const useGetAuthCheck = (enabled: boolean, expiresAt?: number) => {
  return useQuery({
    queryKey: [getAuthCheckContract.queryKey, expiresAt],
    queryFn: getAuthCheckRequest,
    refetchInterval: (query) => {
      if (query.state.data?.data.status === VerificationStatus.Verified) {
        return false;
      }
      return 2 * 1000;
    },

    retry: false,
    enabled,
  });
};
