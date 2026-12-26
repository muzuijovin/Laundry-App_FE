import type { ApiResponse } from "@/features/attendance/types/attendance.types";

export type DriverTaskType = "PICKUP" | "DELIVERY";

// tugas driver dari BE (GET /driver-tasks), sudah include order, customer & alamat
export type DriverTask = {
  id: string;
  type: DriverTaskType;
  status: "WAITING" | "IN_PROGRESS" | "DONE";
  acceptedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  order: {
    id: string;
    orderNumber: string;
    status: string;
    scheduledPickupAt: string;
    // kolom Decimal prisma dikirim sebagai string
    distanceKm: string;
    customer: { id: string; fullName: string; phone: string | null };
    address: {
      recipientName: string;
      phone: string;
      addressLine: string;
      district: string;
      city: string;
      province: string;
      latitude: string;
      longitude: string;
    };
  };
};

export type DriverTasksResponse = ApiResponse<DriverTask[]> & {
  meta: { page: number; totalPage: number; limit: number; totalDriverTasks: number };
};

// filter, sort & pagination diproses di BE
export type DriverTasksQuery = {
  page: number;
  limit: number;
  type?: DriverTaskType;
  search?: string;
  // jarak alamat customer ke outlet (orders.distance_km), bukan posisi driver sekarang
  maxDistanceKm?: number;
  sortBy: "createdAt" | "scheduledPickupAt" | "distanceKm";
  order: "asc" | "desc";
};

// riwayat tugas yang sudah selesai; tanggal dicocokkan dengan tanggal selesai (WIB)
export type DriverHistoryQuery = Pick<DriverTasksQuery, "page" | "limit" | "type" | "search" | "order"> & {
  startDate?: string;
  endDate?: string;
};
