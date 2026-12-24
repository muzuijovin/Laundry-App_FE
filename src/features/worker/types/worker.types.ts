import type { ApiResponse } from "@/features/attendance/types/attendance.types";

export type Station = "WASHING" | "IRONING" | "PACKING";

// DONE tidak ada: order yang selesai masuk riwayat job worker
export type StationProcessStatus = "WAITING" | "IN_PROGRESS" | "BYPASS_REQUESTED";

// order di station worker (GET /station-processes)
export type StationProcess = {
  id: string;
  station: Station;
  status: StationProcessStatus;
  startedAt: string | null;
  // waktu order masuk station
  createdAt: string;
  order: {
    id: string;
    orderNumber: string;
    // kolom Decimal prisma dikirim sebagai string
    totalWeightKg: string | null;
    customer: { fullName: string };
    // tanpa jumlah: worker wajib menghitung ulang sendiri
    items: { laundryItem: { id: string; name: string } }[];
  };
};

export type StationProcessesResponse = ApiResponse<StationProcess[]> & {
  meta: { page: number; totalPage: number; limit: number; totalStationProcesses: number };
};

// filter, sort & pagination diproses di BE
export type StationProcessesQuery = {
  page: number;
  limit: number;
  status?: StationProcessStatus;
  search?: string;
  sortBy: "createdAt" | "orderNumber";
  order: "asc" | "desc";
};

// hasil hitung ulang worker per item, 0 = item nya tidak ada
export type ItemCount = { laundryItemId: string; quantity: number };

// job yang sudah diselesaikan worker (GET /station-processes/history), jumlah hasil hitung ikut dikirim
export type JobHistoryItem = Omit<StationProcess, "status"> & {
  status: "DONE";
  completedAt: string | null;
  items: { quantity: number; laundryItem: { id: string; name: string } }[];
};

export type JobHistoryResponse = ApiResponse<JobHistoryItem[]> & {
  meta: { page: number; totalPage: number; limit: number; totalStationProcesses: number };
};

// riwayat job; tanggal dicocokkan dengan tanggal selesai (WIB), urut berdasarkan waktu selesai
export type JobHistoryQuery = {
  page: number;
  limit: number;
  station?: Station;
  search?: string;
  startDate?: string;
  endDate?: string;
  order: "asc" | "desc";
};
