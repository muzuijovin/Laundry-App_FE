// bentuk data absensi dari BE (prisma model Attendance)
export type Attendance = {
  id: string;
  employeeId: string;
  outletId: string;
  attendanceDate: string;
  clockInAt: string;
  clockOutAt: string | null;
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
