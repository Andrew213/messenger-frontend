import {
  postCallReverseContract,
  type PostCallReverseBody,
} from "@/features/auth/api/call/postCallReverse/postCallReverse.contract";
import request from "@/shared/api/axios";

export async function postCallReverse(data: PostCallReverseBody) {
  const response = await request({
    method: postCallReverseContract.method,
    url: postCallReverseContract.url,
    data,
  });

  return postCallReverseContract.responseSchema.parse(response);
}
