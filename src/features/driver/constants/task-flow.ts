import type { DriverTaskType } from "../types/driver.types";

// urutan status order selama tugas berjalan (SCRUM-41 pickup, SCRUM-56 delivery)
export const TASK_STEPS: Record<DriverTaskType, { status: string; label: string }[]> = {
  PICKUP: [
    { status: "WAITING_FOR_PICKUP", label: "Order Taken" },
    { status: "ON_THE_WAY_TO_OUTLET", label: "On the Way to Outlet" },
    { status: "ARRIVED_AT_OUTLET", label: "Arrived at Outlet" },
  ],
  DELIVERY: [
    { status: "READY_FOR_DELIVERY", label: "Order Taken" },
    { status: "ON_THE_WAY_TO_CUSTOMER", label: "On the Way to Customer" },
    { status: "RECEIVED_BY_CUSTOMER", label: "Delivered to Customer" },
  ],
};

// teks tombol, konfirmasi & pesan sukses di halaman tugas aktif per jenis tugas
export const TASK_COPY: Record<DriverTaskType, { completeLabel: string; confirm: string; success: (orderNumber: string) => string }> = {
  PICKUP: {
    completeLabel: "Confirm Arrived at Outlet",
    confirm: "Has the laundry arrived at the outlet? This can't be undone.",
    success: (orderNumber) => `Pickup completed. Order ${orderNumber} has arrived at the outlet.`,
  },
  DELIVERY: {
    completeLabel: "Confirm Delivered to Customer",
    confirm: "Has the laundry been handed to the customer? This can't be undone.",
    success: (orderNumber) => `Delivery completed. Order ${orderNumber} has been delivered to the customer.`,
  },
};
