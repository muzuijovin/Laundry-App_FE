import Link from "next/link";
import Notice from "@/components/shared/Notice";

type ClockInNoticeProps = { isDone: boolean; attendanceHref: string };

// BE menolak ambil order kalau belum clock-in / sudah clock-out, jadi kasih tahu dari awal
export default function ClockInNotice({ isDone, attendanceHref }: ClockInNoticeProps) {
  if (isDone) return <Notice tone="info">You have clocked out today, so you can&apos;t take or process orders.</Notice>;

  return (
    <Notice tone="info">
      You must clock in before taking an order. <Link href={attendanceHref} className="font-semibold underline">Go to attendance</Link>
    </Notice>
  );
}
