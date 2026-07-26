import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const PasswordInput = ({ register, name, placeholder }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className='relative w-full'>
      <input
        {...register(name, { required: true })}
        type={visible ? 'text' : 'password'}
        placeholder={placeholder}
        className='w-full rounded-2xl border border-slate-200 bg-slate-50/50 pl-5 pr-12 py-3.5 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100'
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors duration-200 cursor-pointer"
        tabIndex={-1}
      >
        {visible ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
      </button>
    </div>
  );
};

export default PasswordInput;
