import { VerificationStatus } from "@/features/auth/VerificationStatus";
import z from "zod";

export const getAuthCheckContract = {
  method: "GET",
  url: "auth/check",
  queryKey: "get auth/check",

  responseSchema: z.object({
    success: z.literal(true),
    data: z.object({
      status: z.enum(VerificationStatus),
      user: z.object({
        id: z.string(),
      }),
      expiresAt: z.iso.datetime(),
    }),
  }),
};
