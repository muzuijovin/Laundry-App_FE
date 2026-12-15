import useGetCountedOrders from '@/hooks/orders/useGetCountedOrders';
import { RiOrderPlayFill } from 'react-icons/ri';
import { MdUpdate, MdDoneAll } from 'react-icons/md';
import { FaHandsWash } from 'react-icons/fa';

export default function LaundryCards() {
  const { data: orders } = useGetCountedOrders();

  const cards = [
    {
      title: 'Pesanan Hari ini',
      icon: <RiOrderPlayFill />,
      count: orders?.today,
    },
    {
      title: 'Menunggu Pickup',
      icon: <MdUpdate />,
      count: orders?.pickup,
    },
    {
      title: 'Sedang Diproses',
      icon: <FaHandsWash />,
      count: orders?.processing,
    },
    {
      title: 'Telah Selesai',
      icon: <MdDoneAll />,
      count: orders?.completed,
    },
  ];

  return (
    <>
      {cards.map((l) => (
        <div key={l.title} className="w-55 p-4 bg-secondary-200 rounded-xl">
          <div className="flex justify-between items-center">
            <h1>{l.title}</h1>
            <p>{l.icon}</p>
          </div>
          <p className="mt-2 font-semibold">{l.count}</p>
        </div>
      ))}
    </>
  );
}
