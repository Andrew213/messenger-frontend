import z from "zod";

export const OTP_LENGTH = 4;

export const postCodeContract = {
  method: "POST",
  url: "auth/code",
  bodySchema: z.object({
    phoneNumber: z.e164(),
    code: z.string().length(OTP_LENGTH).regex(/^\d+$/),
  }),
  responseSchema: z.object({
    success: z.literal(true),
    data: z.object({
      user: z.object({ id: z.string() }),
      expiresAt: z.iso.datetime(),
    }),
  }),
} as const;

export type PostCodeBody = z.infer<typeof postCodeContract.bodySchema>;
