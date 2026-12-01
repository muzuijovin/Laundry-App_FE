'use client';

import { CgProfile } from 'react-icons/cg';
import { MdWork } from 'react-icons/md';
import { TbHanger2Filled } from 'react-icons/tb';
import { GrUserAdmin } from 'react-icons/gr';
import { FaMotorcycle } from 'react-icons/fa6';
import { capitalize } from '@/utils/capitalize';

const outlet = process.env.NEXT_PUBLIC_OUTLETS?.split(',');

console.log(outlet);

export default function StaffRegister() {
  return (
    <>
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <a href="/admin/staffs">Staff</a>
          </li>
          <li>
            <span>Daftarkan Staf Baru</span>
          </li>
        </ul>
      </div>
      <h1 className="lg:text-[28px] font-bold">Daftarkan Staf Baru</h1>
      <p>
        Daftarkan akun staf baru untuk outlet atau operasional lapangan Wishy
        Washy.
      </p>
      <div className="w-full mt-7 flex justify-center">
        <div className="w-200 h-fit p-5 bg-white shadow-xl rounded-2xl">
          <div className="flex justify-between">
            <div className="flex gap-2 items-center">
              <CgProfile />
              <span className="font-semibold">Informasi Pribadi & Kontak</span>
            </div>
            <p className="py-1 px-2 bg-red-600 text-white text-xs rounded-full glass">
              Wajib diisi
            </p>
          </div>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-base">
              Nama Lengkap<span className="text-red-600">*</span>
            </legend>
            <input
              type="text"
              className="input input-neutral w-full border"
              placeholder="Ketik nama lengkap..."
            />
            <p className="label text-red-600">error</p>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-base">
              Nomor Handphone aktif<span className="text-red-600">*</span>
            </legend>
            <input
              type="text"
              className="input input-neutral w-full border"
              placeholder="Ketik nomor handphone..."
            />
            <p className="label text-red-600">error</p>
          </fieldset>
          <div className="mt-5 flex gap-2 items-center">
            <MdWork />
            <span className="font-semibold">Peran & Penugasan Operasional</span>
          </div>
          <div className="mt-3 lg:flex justify-between">
            <div className="w-50 h-fit p-4 bg-accent-soft rounded-2xl hover:bg-blue-200">
              <div className="flex gap-2 items-center">
                <TbHanger2Filled />
                <h2 className="font-semibold">Worker</h2>
              </div>
              <p className="h-15 text-sm">
                Operator proses mesin cuci, setrika pakaian, dan pengemasan
                pakaian.
              </p>
              <input
                type="checkbox"
                value={'WORKER'}
                className="mt-5 block ml-auto checkbox checkbox-primary border rounded-lg bg-yellow-400"
              />
            </div>
            <div className="w-50 h-fit p-4 bg-accent-soft rounded-2xl hover:bg-blue-200">
              <div className="flex gap-2 items-center">
                <FaMotorcycle />
                <h2 className="font-semibold">Driver</h2>
              </div>
              <p className="h-15 text-sm">
                Armada antar-jemput laundry pelanggan.
              </p>
              <input
                type="checkbox"
                value={'WORKER'}
                className="mt-5 block ml-auto checkbox checkbox-primary border rounded-lg bg-yellow-400"
              />
            </div>
            <div className="w-50 h-fit p-4 bg-accent-soft rounded-2xl hover:bg-blue-200">
              <div className="flex gap-2 items-center">
                <GrUserAdmin />
                <h2 className="font-semibold">Outlet Admin</h2>
              </div>
              <p className="h-15 text-sm">
                Kasir outlet, penerimaan pesanan drop-off, dan pembukuan harian
              </p>
              <input
                type="checkbox"
                value={'WORKER'}
                className="mt-5 block ml-auto checkbox checkbox-primary border rounded-lg bg-yellow-400"
              />
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Penempatan<span className="text-red-600">*</span>
              </legend>
              <select defaultValue="Pilih outlet" className="select border">
                <option disabled={true}>Pilih outlet</option>
                {outlet!.map((o, i) => (
                  <option key={i}>{`Wishy Washy ${o}`}</option>
                ))}
              </select>
              <span className="label text-red-600">error</span>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Station<span className="text-red-600">*</span>
              </legend>
              <select defaultValue="Pilih station" className="select border">
                <option disabled={true}>Pilih station</option>
                {outlet!.map((o, i) => (
                  <option key={i}>{`Wishy Washy ${o}`}</option>
                ))}
              </select>
              <span className="label">Khusus untuk role 'Worker'</span>
            </fieldset>
          </div>
        </div>
      </div>
    </>
  );
}
