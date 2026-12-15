import z from "zod";

export const postCallContract = {
  method: "POST",
  url: "auth/call",

  bodySchema: z.object({
    phoneNumber: z.string(),
  }),

  responseSchema: z.object({
    success: z.literal(true),
    data: z.object({
      blockedUntil: z.iso.datetime().nullable(),
      expiresAt: z.iso.datetime(),
      failedAttempts: z.number(),
      resendAvailableAt: z.iso.datetime(),
    }),
  }),
};
export type postCallBody = z.infer<typeof postCallContract.bodySchema>;

export const otpStateSchema = postCallContract.responseSchema.shape.data
  .pick({ expiresAt: true, resendAvailableAt: true })
  .extend({ phoneNumber: z.e164(), formattedPhone: z.string() });

export type OTPState = z.infer<typeof otpStateSchema>;
