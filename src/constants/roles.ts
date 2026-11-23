export const ROLES = {
  CUSTOMER: "CUSTOMER",
  SUPER_ADMIN: "SUPER_ADMIN",
  OUTLET_ADMIN: "OUTLET_ADMIN",
  WORKER: "WORKER",
  DRIVER: "DRIVER",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
