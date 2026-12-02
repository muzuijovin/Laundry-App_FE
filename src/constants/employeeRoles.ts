import { IconType } from 'react-icons';
import { TbHanger2Filled } from 'react-icons/tb';
import { FaMotorcycle } from 'react-icons/fa6';
import { GrUserAdmin } from 'react-icons/gr';
import { ROLES, Role } from './roles';

export const employeeRoles: {
  value: Role;
  label: string;
  description: string;
  icon: IconType;
}[] = [
  {
    value: ROLES.WORKER,
    label: 'Worker',
    description: 'Operator proses mesin cuci, setrika pakaian, dan pengemasan pakaian.',
    icon: TbHanger2Filled,
  },
  {
    value: ROLES.DRIVER,
    label: 'Driver',
    description: 'Armada antar-jemput laundry pelanggan.',
    icon: FaMotorcycle,
  },
  {
    value: ROLES.OUTLET_ADMIN,
    label: 'Outlet Admin',
    description: 'Kasir outlet, penerimaan pesanan drop-off, dan pembukuan harian.',
    icon: GrUserAdmin,
  },
];