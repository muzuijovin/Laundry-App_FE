import { LuPhoneCall, LuStore } from 'react-icons/lu';
import { RiTruckLine } from 'react-icons/ri';
import { PiSealCheckBold } from 'react-icons/pi';
import { IoLocationOutline } from 'react-icons/io5';
import { sortedCities } from '@/constants/cities';
import { sortedProvinces } from '@/constants/provinces';
import { capitalize } from '@/utils/capitalize';
import { sortedDistricts } from '@/constants/districts';

export default function NewOutlet() {
  return (
    <>
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <a href="/admin/outlets">Daftar Outlet</a>
          </li>
          <li>
            <a>Registrasi Cabang Baru</a>
          </li>
        </ul>
      </div>
      <h1 className="lg:text-[28px] font-bold">Tambah Outlet Baru</h1>
      <p>
        Isi informasi outlet, atur tarif layanan, dan area penjemputan yang
        dapat dijangkau driver.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div>
          <div className="h-fit p-5 bg-white shadow-lg rounded-2xl">
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <LuStore />
                <span className="font-semibold">
                  Informasi Identitas & Kontak Outlet
                </span>
              </div>
              <p className="py-1 px-2 bg-red-600 text-white text-xs rounded-full glass">
                Wajib diisi
              </p>
            </div>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Nama Outlet<span className="text-red-600">*</span>
              </legend>
              <label className="input border w-full">
                <input
                  type="text"
                  className="grow"
                  placeholder="Ketik nama outlet..."
                />
                <PiSealCheckBold className="text-lg" />
              </label>
              <p className="label text-red-600">error</p>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Nomor Telepon Outlet<span className="text-red-600">*</span>
              </legend>
              <label className="input border w-full">
                <input
                  type="text"
                  className="grow"
                  placeholder="Ketik nomor telepon..."
                />
                <LuPhoneCall className="text-lg" />
              </label>
              <p className="label">
                Kontak PIC operasional untuk dispatch driver
              </p>
            </fieldset>
          </div>
          <div className="mt-5 h-fit p-5 bg-white shadow-lg rounded-2xl">
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <IoLocationOutline />
                <span className="font-semibold">Lokasi & Alamat Outlet</span>
              </div>
              <p className="py-1 px-2 bg-red-600 text-white text-xs rounded-full glass">
                Wajib diisi
              </p>
            </div>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Alamat Lengkap Outlet<span className="text-red-600">*</span>
              </legend>
              <textarea
                className="textarea h-24 w-full border"
                placeholder="ketik alamat lengkap..."
              ></textarea>
              <p className="label text-red-600">error</p>
            </fieldset>
            <div className="grid grid-cols-2 gap-3">
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-base">
                  Provinsi<span className="text-red-600">*</span>
                </legend>
                <select defaultValue="Pilih provinsi" className="select border">
                  <option disabled={true}>Pilih provinsi</option>
                  {sortedProvinces.map((p, i) => (
                    <option key={i}>{capitalize(p)}</option>
                  ))}
                </select>
                <span className="label text-red-600">error</span>
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-base">
                  Kota<span className="text-red-600">*</span>
                </legend>
                <select defaultValue="Pilih kota" className="select border">
                  <option disabled={true}>Pilih kota</option>
                  {sortedCities.map((c, i) => (
                    <option key={i}>{capitalize(c)}</option>
                  ))}
                </select>
                <span className="label text-red-600">error</span>
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-base">
                  Kecamatan<span className="text-red-600">*</span>
                </legend>
                <select
                  defaultValue="Pilih kecamatan"
                  className="select border"
                >
                  <option disabled={true}>Pilih kecamatan</option>
                  {sortedDistricts.map((d, i) => (
                    <option key={i}>{capitalize(d)}</option>
                  ))}
                </select>
                <span className="label text-red-600">error</span>
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-base">Kode Pos</legend>
                <input
                  type="text"
                  className="input border"
                  placeholder="Ketik kode pos"
                />
                <span className="label">Opsional</span>
              </fieldset>
            </div>
          </div>
          <div className="mt-5 h-fit p-5 bg-white shadow-lg rounded-2xl">
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <RiTruckLine />
                <span className="font-semibold">
                  Tarif Operasional & Parameter Layanan
                </span>
              </div>
              <p className="py-1 px-2 bg-red-600 text-white text-xs rounded-full glass">
                Wajib diisi
              </p>
            </div>
            <fieldset>
              <legend className="fieldset-legend">
                Radius Layanan Operasional
                <span className="text-red-600">*</span>
              </legend>
              <p className="text-sm">
                Batas jangkauan layanan antar-jemput laundry ditetapkan maksimal
                5 kilometer dari outlet.
              </p>
              <div className="mt-3 flex gap-4 w-full">
                <input
                  type="range"
                  min={0}
                  max="5"
                  defaultValue="0"
                  className="range"
                  step="1"
                />
                <h2>
                  Radius: <span className="font-semibold">1 Kilometer</span>
                </h2>
              </div>
            </fieldset>
            <div className="mt-5 flex justify-between">
              <fieldset className="w-full max-w-xs">
                <legend className="fieldset-legend">Tarif Dasar Kiloan</legend>
                <div className="grid grid-cols-[20%_50%]">
                  <h4 className="flex items-center justify-center h-10 bg-base-300 font-semibold rounded-l-lg">
                    Rp
                  </h4>
                  <h4 className="flex items-center justify-center bg-white rounded-r-lg border">
                    8.000 / Kg
                  </h4>
                </div>
                <label className="label text-xs">
                  Tarif dasar cuci regular (cuci, setrika, bungkus){' '}
                </label>
              </fieldset>
              <fieldset className="w-full max-w-xs">
                <legend className="fieldset-legend">Ongkos Kirim Armada</legend>
                <div className="grid grid-cols-[20%_50%]">
                  <h4 className="flex items-center justify-center h-10 bg-base-300 font-semibold rounded-l-lg">
                    Rp
                  </h4>
                  <h4 className="flex items-center justify-center bg-white rounded-r-lg border">
                    10.000 / Km
                  </h4>
                </div>
                <label className="label text-xs">
                  Dihitung otomatis via radius GPS rute antar
                </label>
              </fieldset>
            </div>
          </div>
        </div>
        <div className="bg-yellow-50"></div>
      </div>
    </>
  );
}
