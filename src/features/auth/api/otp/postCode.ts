import request from "@/shared/api/axios";
import { postCodeContract, type PostCodeBody } from "./postCode.contract";

export async function postCodeRequest(data: PostCodeBody) {
  const response = await request({
    method: postCodeContract.method,
    url: postCodeContract.url,
    data: postCodeContract.bodySchema.parse(data),
  });
  return postCodeContract.responseSchema.parse(response);
}
