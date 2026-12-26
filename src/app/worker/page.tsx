import { redirect } from "next/navigation";

// /worker (tujuan setelah login staff) langsung ke absensi, karena worker wajib clock-in dulu sebelum memproses order
export default function WorkerPage() {
  redirect("/worker/attendance");
}
