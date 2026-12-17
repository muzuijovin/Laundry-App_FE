'use client';

import { CircleUserRound } from 'lucide-react';
import { toast } from 'react-toastify';

export default function GoogleLoginButton() {
  // social login belum tersedia di BE, tampilkan info saja
  const onClick = () => {
    toast.info('Login dengan Google belum tersedia');
  };

  return (
    <button
      type='button'
      onClick={onClick}
      className='btn btn-outline w-full border-base-300 bg-base-100 font-semibold'
    >
      <CircleUserRound size={18} className='text-primary' />
      Google
    </button>
  );
}