import { getAuthCheckContract } from "@/features/auth/api/call/getAuthCheck/getAuthCheck.contract";
import request from "@/shared/api/axios";

export const getAuthCheckRequest = async () => {
  const response = await request({
    method: getAuthCheckContract.method,
    url: getAuthCheckContract.url,
  });

  return getAuthCheckContract.responseSchema.parse(response);
};
