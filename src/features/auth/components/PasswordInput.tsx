'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { UseFormRegisterReturn } from 'react-hook-form';

type PasswordInputProps = {
  registration: UseFormRegisterReturn;
  placeholder: string;
};

export default function PasswordInput({ registration, placeholder }: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <label className='input input-bordered flex w-full items-center gap-2'>
      <input
        {...registration}
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        className='grow'
      />
      <button
        type='button'
        onClick={() => setShow(!show)}
        aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </label>
  );
}