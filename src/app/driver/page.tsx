import { redirect } from "next/navigation";

// /driver (tujuan setelah login staff) langsung ke absensi, karena driver wajib clock-in dulu sebelum memproses order
export default function DriverPage() {
  redirect("/driver/attendance");
}
