// bentuk data absensi dari BE (prisma model Attendance)
export type Attendance = {
  id: string;
  employeeId: string;
  outletId: string;
  attendanceDate: string;
  clockInAt: string;
  clockOutAt: string | null;
  // dari shift: jam kerja mulai dihitung & jam wajib selesai (null untuk absensi lama sebelum ada shift)
  workStartAt: string | null;
  requiredEndAt: string | null;
  lateMinutes: number;
  earlyCheckoutMinutes: number;
  // terisi saat clock-out, maksimal sampai requiredEndAt (lembur tidak dihitung)
  workMinutes: number | null;
  createdAt: string;
  updatedAt: string;
};

// format respons standar BE: { success, message, data }
export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

// status absensi hari ini, dipakai untuk menentukan tombol & badge
export type AttendanceStatus = "NOT_CLOCKED_IN" | "WORKING" | "DONE";

// satu baris log absensi (GET /attendances/me), sudah include outlet
export type AttendanceLog = Attendance & {
  outlet: { id: string; name: string };
};

// meta pagination dari BE
export type AttendanceLogMeta = {
  page: number;
  totalPage: number;
  limit: number;
  totalAttendances: number;
};

export type AttendanceLogResponse = ApiResponse<AttendanceLog[]> & {
  meta: AttendanceLogMeta;
};

// query filter log, dikirim apa adanya ke BE (pagination & filter di server)
export type AttendanceLogQuery = {
  page: number;
  limit: number;
  startDate?: string;
  endDate?: string;
  order: "asc" | "desc";
};

export type AttendanceRole = "DRIVER" | "WORKER";

// filter status di report (sama dengan enum BE)
export type PunctualityStatus = "ON_TIME" | "LATE" | "EARLY_CHECKOUT";

// satu baris laporan admin (GET /attendances), include data karyawan & outlet
export type AttendanceReportItem = AttendanceLog & {
  employee: {
    id: string;
    station: string | null;
    user: { id: string; fullName: string; email: string; role: AttendanceRole };
  };
};

export type AttendanceReportResponse = ApiResponse<AttendanceReportItem[]> & {
  meta: AttendanceLogMeta;
};

// filter laporan; outletId hanya dipakai SUPER_ADMIN (outlet admin dipaksa ke outlet nya di BE)
export type AttendanceReportQuery = AttendanceLogQuery & {
  search?: string;
  role?: AttendanceRole;
  status?: PunctualityStatus;
  outletId?: string;
};

// ringkasan halaman absensi (GET /attendances/me/summary); jam shift "HH:mm" WIB, null kalau belum diatur admin
export type AttendanceSummaryData = {
  station: "WASHING" | "IRONING" | "PACKING" | null;
  outlet: { id: string; name: string } | null;
  shift: { name: string; startTime: string; endTime: string } | null;
  // rekap bulan ini (WIB), menit kerja yang dihitung tanpa lembur
  month: { presentDays: number; lateDays: number; workMinutes: number };
};
