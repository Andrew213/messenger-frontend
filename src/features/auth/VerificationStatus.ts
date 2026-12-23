export const VerificationStatus = {
  Pending: "pending",
  Verified: "verified",
  Expired: "expired",
} as const;

export type VerificationStatus =
  (typeof VerificationStatus)[keyof typeof VerificationStatus];
