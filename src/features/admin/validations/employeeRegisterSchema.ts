import * as z from 'zod';

const emptyToUndefined = (v: unknown) =>
  typeof v === 'string' && v.trim() === '' ? undefined : v;

const maxFileSize = 1024 * 1024 * 5;
const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

export const employeeRegisterSchema = z
  .object({
    fullName: z
      .string('Nama lengkap wajib diisi')
      .trim()
      .min(1, 'Nama lengkap wajib diisi')
      .max(100, 'Nama lengkap maksimal 100 karakter'),

    email: z
      .string('Email wajib diisi')
      .trim()
      .toLowerCase()
      .pipe(
        z
          .email('Format email tidak valid')
          .max(255, 'Email maksimal 255 karakter'),
      ),
      
    phone: z.preprocess(
      emptyToUndefined,
      z
        .string('Nomor telepon harus berupa teks')
        .trim()
        .regex(
          /^[0-9]+$/,
          'Nomor telepon hanya boleh berisi angka dan tanpa spasi',
        )
        .max(20, 'Nomor telepon maksimal 20 karakter')
        .optional(),
    ),

    role: z
      .string('Role wajib diisi')
      .trim()
      .toUpperCase()
      .pipe(
        z.enum(
          ['OUTLET_ADMIN', 'WORKER', 'DRIVER'],
          'Role harus salah satu dari Outlet Admin, Worker, atau Driver',
        ),
      ),

    station: z.preprocess(
      emptyToUndefined,
      z
        .string('Station harus diisi')
        .trim()
        .toUpperCase()
        .pipe(
          z.enum(
            ['WASHING', 'IRONING', 'PACKING'],
            'Station harus salah satu dari Washing, Ironing, atau Packing',
          ),
        )
        .optional(),
    ),

    avatarUrl: z
      .custom<FileList | undefined>()
      .optional()
      .refine((a) => !a?.length || a[0].size <= maxFileSize, {
        message: 'Ukuran foto maksimal 5 MB',
      })
      .refine((a) => !a?.length || allowedTypes.includes(a[0].type), {
        message: 'Foto harus berformat jpg, png, atau webp',
      }),

    outletId: z.uuid('Outlet harus dipilih'),

    shiftId: z.uuid('Shift harus dipilih'),
  })
  .refine((e) => (e.role === 'WORKER' ? !!e.station : !e.station), {
    message: 'Station wajib diisi untuk worker dan kosong untuk role lain',
    path: ['station'],
  });

export type EmployeeRegisterInput = z.input<typeof employeeRegisterSchema>;
export type EmployeeRegisterOutput = z.output<typeof employeeRegisterSchema>;
