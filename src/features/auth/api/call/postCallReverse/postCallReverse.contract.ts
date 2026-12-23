import z from "zod";

export const postCallReverseContract = {
  method: "POST",
  url: "auth/reverse-call",

  bodySchema: z.object({
    phoneNumber: z.string(),
  }),

  responseSchema: z.object({
    success: z.literal(true),
    data: z.object({
      callPhone: z.string(),
      callPhoneHtml: z.string(),
      expiresAt: z.iso.datetime(),
    }),
  }),
};

export type PostCallReverseBody = z.infer<
  typeof postCallReverseContract.bodySchema
>;
