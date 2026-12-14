import Link from "next/link";
import Notice from "@/components/shared/Notice";

// driver cuma boleh pegang 1 tugas, jadi diarahkan menyelesaikan yang aktif dulu
export default function ActiveOrderBanner({ orderNumber }: { orderNumber: string }) {
  return (
    <Notice tone="info">
      Order <span className="font-semibold">{orderNumber}</span> is still active. Finish it before taking another one.{" "}
      <Link href="/driver/active-order" className="font-semibold underline">View active order</Link>
    </Notice>
  );
}
