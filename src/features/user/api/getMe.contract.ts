import z from "zod";

export const GetMeContract = {
  METHOD: "GET",
  URL: "users/me",
  QUERY_KEY: ["me"],
  schema: z.object({
    data: z.object({
      id: z.string(),
    }),
    success: z.boolean(),
  }),
} as const;

export type GetMeResponse = z.infer<typeof GetMeContract.schema>;
