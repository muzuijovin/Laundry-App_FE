'use client';

import { CgProfile } from 'react-icons/cg';
import { LuPhone } from 'react-icons/lu';
import { IoLocationOutline, IoShirtOutline } from 'react-icons/io5';
import { MdOutlineAccessTime, MdOutlineScale } from 'react-icons/md';
import { FaMotorcycle } from 'react-icons/fa6';
import { RiErrorWarningLine } from 'react-icons/ri';
import { GiPadlock } from 'react-icons/gi';
import { Suspense, useState } from 'react';
import QuantityStepper from '@/features/order/components/quantityStepper';
import { useParams, useRouter } from 'next/navigation';
import useGetOrderDetail from '@/hooks/orders/useGetOrderDetail';
import { capitalize } from '@/utils/capitalize';
import { Asia } from '@/utils/localTime';
import { tanggal } from '@/utils/localDate';
import { useForm, useWatch } from 'react-hook-form';
import {
  ProcessOrderInput,
  ProcessOrderOutput,
  processOrderSchema,
} from '@/features/order/validations/processOrderSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import usePatchProcessOrder from '@/hooks/orders/usePatchProcessOrder';
import useGetLaundryItems from '@/hooks/laundry-items/useGetLaundryItems';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import AddItemDialog from '@/features/order/components/addItemDialog';
import withAuthGuard from '@/hoc/withAuthGuard';
import { ROLES } from '@/constants/roles';
import { rupiah } from '@/utils/idr';

function ProcessOrderContent() {
  const router = useRouter();
  const { orderId } = useParams<{ orderId: string }>();
  const { data: order, isPending, isError } = useGetOrderDetail(orderId);
  const { mutate, isPending: isSubmitting } = usePatchProcessOrder(orderId);
  const { data: laundryItem } = useGetLaundryItems({ page: 1, limit: 100 });
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const laundryItems = (laundryItem?.data ?? []).filter((l) => l.isActive);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<ProcessOrderInput, unknown, ProcessOrderOutput>({
    resolver: zodResolver(processOrderSchema),
    defaultValues: { items: [] },
  });

  const itemsError = errors.items?.message ?? errors.items?.root?.message;
  const weightError = errors?.totalWeightKg?.message ?? errors?.root?.message;
  const weightKg = useWatch({ control, name: 'totalWeightKg' }) || 0;
  const distance = order?.distanceKm ?? 0;
  const laundryFee = Math.round(
    Number(weightKg) * Number(process.env.NEXT_PUBLIC_LAUNDRY_FEE),
  );
  const deliveryFee = Math.round(
    Number(distance) * Number(process.env.NEXT_PUBLIC_DELIVERY_FEE),
  );

  const syncQuantities = (next: Record<string, number>) => {
    setQuantities(next);
    setValue(
      'items',
      Object.entries(next)
        .filter(([, q]) => q > 0)
        .map(([laundryItemId, quantity]) => ({ laundryItemId, quantity })),
      { shouldValidate: true },
    );
  };

  const changeQuantity = (itemId: string, value: number) => {
    syncQuantities({ ...quantities, [itemId]: value });
  };

  const addItems = (itemsIds: string[]) => {
    const next = { ...quantities };
    for (const id of itemsIds) next[id] = 1;
    syncQuantities(next);
  };

  const removeItem = (itemId: string) => {
    const next = { ...quantities };
    delete next[itemId];
    syncQuantities(next);
  };

  const selectedItems = Object.keys(quantities)
    .map((id) => laundryItems?.find((l) => l.id === id))
    .filter((l) => l !== undefined);

  const availableItem = laundryItems?.filter((l) => !(l.id in quantities));

  const onSubmit = (data: ProcessOrderOutput) => {
    mutate(data, {
      onSuccess: () => {
        toast.success('Pesanan berhasil diproses');
        router.push('/admin/orders');
      },
      onError: (err) => {
        const message =
          err instanceof AxiosError ? err.response?.data?.message : undefined;
        toast.error(message ?? 'Pesanan gagal diproses');
      },
    });
  };

  if (isPending) return <span className="loading loading-spinner" />;
  if (isError || !order) return <p>Pesanan tidak ditemukan.</p>;

  return (
    <>
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <a href="/admin/orders">Daftar Pesanan</a>
          </li>
          <li>
            <a>Proses Pesanan</a>
          </li>
        </ul>
      </div>
      <h1 className="lg:text-[28px] font-bold">
        No. Pesanan: {order.orderNumber}
      </h1>
      <div className="mt-5 flex justify-center items-start">
        {order.status !== 'ARRIVED_AT_OUTLET' ? (
          <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-center">
            <GiPadlock className="text-6xl text-red-600" />
            <h1 className="font-semibold text-2xl">
              {order?.processedAt
                ? 'Laundry ini sudah diproses'
                : 'Laundry belum sampai di outlet'}
            </h1>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-3"
          >
            <div>
              <div className="h-fit p-5 bg-white shadow-lg rounded-2xl border">
                <p className="font-semibold">Ringkasan Pesanan</p>
                <div className="mt-3 flex gap-20">
                  <div className="flex gap-2 items-center">
                    <CgProfile />
                    <h1>{order.address.recipientName}</h1>
                  </div>
                  <div className="flex gap-2 items-center">
                    <LuPhone />
                    <h1>{order.address.phone}</h1>
                  </div>
                </div>
                <hr className="my-4 border-line" />
                <div className="text-sm">
                  <div className="flex gap-1 items-center">
                    <IoLocationOutline />
                    <h1>Alamat Penjemputan</h1>
                  </div>
                  <p className="mt-1 label">{`${order.address.addressLine}, ${capitalize(order.address.district)}, ${capitalize(order.address.city)}`}</p>
                </div>
                <div className="flex gap-20">
                  <div className="mt-3 text-sm">
                    <div className="flex gap-1 items-center">
                      <MdOutlineAccessTime />
                      <h1>Waktu Pickup</h1>
                    </div>
                    <p className="mt-1 label">
                      {`${tanggal.format(new Date(order.scheduledPickupAt))}, ${Asia.format(new Date(order?.scheduledPickupAt))} WIB`}
                    </p>
                  </div>
                  <div className="mt-3 text-sm">
                    <div className="flex gap-1 items-center">
                      <FaMotorcycle />
                      <h1>Nama Driver</h1>
                    </div>
                    <p className="mt-1 label">
                      {order?.driverTasks[0]?.driver?.user.fullName ??
                        'Belum ada driver'}
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="mt-7 p-5 h-fit bg-white shadow-lg rounded-2xl border">
                  <div className="flex gap-1 items-center">
                    <MdOutlineScale />
                    <h1 className="font-semibold">Total Berat (kg)</h1>
                  </div>
                  <p className="text-sm text-gray-600">
                    Timbang laundry sebelum masuk ke proses pencucian.
                  </p>
                  <input
                    type="number"
                    min={0.01}
                    step={0.01}
                    placeholder="Masukkan total berat..."
                    className="mt-2 input input-neutral border"
                    {...register('totalWeightKg')}
                  />
                  {weightError && (
                    <div className="mt-2 flex gap-1 items-center label text-red-500 text-xs">
                      <RiErrorWarningLine />
                      <span>{weightError}</span>
                    </div>
                  )}
                </div>
                <div className="mt-7 bg-white rounded-2xl border overflow-hidden">
                  <div className="p-5 flex gap-4 items-center justify-between">
                    <div>
                      <div className="flex gap-1 items-center">
                        <IoShirtOutline />
                        <h1 className="font-semibold">Daftar Item Cucian</h1>
                      </div>
                      <p className="text-sm text-gray-600">
                        Hitung jumlah item untuk pencatatan manifest outlet.
                      </p>
                    </div>
                    <AddItemDialog items={availableItem} onAdd={addItems} />
                  </div>
                  {itemsError && (
                    <div className="px-5 pb-3 flex gap-1 items-center text-red-500 text-xs">
                      <RiErrorWarningLine />
                      <span>{itemsError}</span>
                    </div>
                  )}
                  {selectedItems.length === 0 && (
                    <p className="py-6 text-center text-sm text-ink-muted border-t border-line">
                      Belum ada item. Klik &quot;Tambah item&quot; untuk
                      memilih.
                    </p>
                  )}
                  {selectedItems.map((item) => (
                    <div
                      key={item.id}
                      className="py-3 px-10 flex items-center justify-between border-t border-line"
                    >
                      <p>{capitalize(item.name)}</p>
                      <div className="flex gap-2 items-center">
                        <QuantityStepper
                          min={1}
                          value={quantities[item.id]}
                          onChange={(v) => changeQuantity(item.id, v)}
                        />
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="btn btn-ghost btn-xs text-red-500"
                          aria-label="Hapus item"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="h-fit p-5 bg-secondary-200 border rounded-2xl lg:sticky lg:top-20">
              <h2 className="font-semibold text-lg">Ringkasan Biaya</h2>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p>Biaya Laundry/kg</p>
                  <p className="mt-1 label px-2 py-1 bg-white rounded-xl text-sm">
                    {`${weightKg} kg x ${rupiah.format(Number(process.env.NEXT_PUBLIC_LAUNDRY_FEE))}`}
                  </p>
                </div>
                <h2 className="font-semibold text-xl">
                  {rupiah.format(laundryFee)}
                </h2>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p>Ongkos Kirim/km</p>
                  <p className="mt-1 label px-2 py-1 bg-white rounded-xl text-sm">
                    {`${distance} km x ${rupiah.format(Number(process.env.NEXT_PUBLIC_DELIVERY_FEE))}`}
                  </p>
                </div>
                <h2 className="font-semibold text-xl">
                  {rupiah.format(deliveryFee)}
                </h2>
              </div>
              <hr className="my-4 border-black" />
              <div className="flex items-center justify-between">
                <h2 className="text-xl">Total</h2>
                <h1 className="text-2xl font-semibold text-primary-800">
                  {rupiah.format(laundryFee + deliveryFee)}
                </h1>
              </div>
              <button
                disabled={isSubmitting}
                className="mt-5 w-full btn btn-primary rounded-md"
              >
                {isSubmitting ? 'Sedang diproses...' : 'Proses'}
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}

function ProcessOrderPage() {
  return (
    <Suspense fallback={''}>
      <ProcessOrderContent />
    </Suspense>
  );
}

export default withAuthGuard(ProcessOrderPage, [ROLES.OUTLET_ADMIN]);
