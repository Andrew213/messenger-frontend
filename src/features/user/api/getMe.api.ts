import request from "@/shared/api/axios";
import { GetMeContract } from "./getMe.contract";

export const getMe = async () => {
  const data = await request({
    method: GetMeContract.METHOD,
    url: GetMeContract.URL,
  });

  return GetMeContract.schema.parse(data);
};
