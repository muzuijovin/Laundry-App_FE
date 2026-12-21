import { CgProfile } from 'react-icons/cg';
import { RiCustomerService2Fill } from 'react-icons/ri';
import { TbHanger2Filled } from 'react-icons/tb';
import { FaMotorcycle } from 'react-icons/fa6';
import { FaDatabase } from 'react-icons/fa';
import useGetCountedUsers from '@/hooks/users/useGetCountedUsers';

export default function AccountCards({ role }: { role: string }) {
  const { data: user } = useGetCountedUsers();

  const cards = [
    { title: 'Total Pengguna', icon: <FaDatabase />, count: user?.total },
    { title: 'Customer', icon: <CgProfile />, count: user?.byRole?.CUSTOMER },
    {
      title: 'Outlet Admin',
      icon: <RiCustomerService2Fill />,
      count: user?.byRole?.OUTLET_ADMIN,
    },
    { title: 'Worker', icon: <TbHanger2Filled />, count: user?.byRole?.WORKER },
    { title: 'Driver', icon: <FaMotorcycle />, count: user?.byRole?.DRIVER },
  ];

  const visibleCard =
    role === 'OUTLET_ADMIN'
      ? cards.filter((c) => c.title !== 'Customer')
      : cards;

  return (
    <>
      {visibleCard.map((card) => (
        <div key={card.title} className="w-55 p-4 bg-accent-soft rounded-xl">
          <div className="flex justify-between items-center">
            <h1>{card.title}</h1>
            {card.icon}
          </div>
          <p className="mt-2 font-semibold">{card.count ?? 0} Akun</p>
        </div>
      ))}
    </>
  );
}
