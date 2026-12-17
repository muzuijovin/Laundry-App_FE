import { axiosInstance } from '@/lib/axios-instance.lib';

export type UserCoords = {
  lat: number;
  lng: number;
};

export type LandingOutlet = {
  id: string;
  name: string;
  phone: string | null;
  addressLine: string;
  city: string;
  district: string;
  latitude: number;
  longitude: number;
  serviceRadiusKm: number;
  pricePerKg: number;
  distanceKm: number | null;
  isInServiceArea: boolean;
};

export type LandingData = {
  outlets: LandingOutlet[];
  nearestOutlet: LandingOutlet | null;
  laundryItems: { id: string; name: string }[];
  stats: {
    totalOutlets: number;
    totalCustomers: number;
    totalCompletedOrders: number;
  };
};

export default async function GetLanding(coords: UserCoords | null) {
  const res = await axiosInstance.get('/landing', {
    params: coords ?? undefined,
  });

  return res?.data?.data as LandingData;
}