export type Address = {
  id: string;
  label: string;
  recipientName: string;
  addressLine: string;
  province: string;
  city: string;
  district: string;
  postalCode: string | null;
  isPrimary: boolean;
};

export type PickupOrder = {
  id: string;
  orderNumber: string;
  status: string;
  scheduledPickupAt: string;
  distanceKm: string;
  customer: { fullName: string };
  outlet: { name: string };
};