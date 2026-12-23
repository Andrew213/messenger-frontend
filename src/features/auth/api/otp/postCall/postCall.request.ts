import {
  postCallContract,
  type postCallBody,
} from "@/features/auth/api/otp/postCall/postCall.contract";
import request from "@/shared/api/axios";

export const postCallRequest = async (data: postCallBody) => {
  const response = await request({
    method: postCallContract.method,
    url: postCallContract.url,
    data,
  });

  return postCallContract.responseSchema.parse(response);
};
