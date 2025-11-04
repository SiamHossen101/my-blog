import React, { useState } from 'react';
import { AiOutlineShoppingCart } from 'react-icons/ai';
import { CiMenuBurger } from 'react-icons/ci';
import { IoSearchOutline } from 'react-icons/io5';
import { PiTelegramLogoLight } from "react-icons/pi";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='shadow-xl sticky top-0 bg-white z-50'>
      <div className='flex items-center justify-between container mx-auto py-3 px-4 lg:px-24'>
        {/* Logo */}
        <img src="https://sakib-react-blog.netlify.app/assets/log-Dc-JXeFD.jpg" alt="" className='w-36'/>

        {/* Desktop Menu */}
        <div className='hidden lg:flex items-center gap-12'>
          <div className='flex gap-8'>
            <p className='cursor-pointer hover:text-[#F85875]'>Home</p>
            <p className='cursor-pointer hover:text-[#F85875]'>Success Story</p>
            <p className='cursor-pointer hover:text-[#F85875]'>About</p>
            <p className='cursor-pointer hover:text-[#F85875]'>Blog</p>
            <p className='cursor-pointer hover:text-[#F85875]'>Contact</p>
          </div>
          <div className='flex items-center gap-8'>
            <div className='flex items-center gap-1 bg-[#FB5875] text-white justify-center py-1 rounded-md px-3'>
              <PiTelegramLogoLight />
              <p>Join Now</p>
            </div>
            <div className='flex gap-3 text-xl'>
              <IoSearchOutline />
              <AiOutlineShoppingCart />
            </div>
          </div>
        </div>

        {/* Mobile Menu Icon */}
        <div className='lg:hidden text-2xl cursor-pointer' onClick={() => setMenuOpen(!menuOpen)}>
          <CiMenuBurger />
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className='lg:hidden bg-white shadow-md px-4 py-4'>
          <div className='flex flex-col gap-4 text-center'>
            <p className='cursor-pointer hover:text-[#F85875]'>Home</p>
            <p className='cursor-pointer hover:text-[#F85875]'>Success Story</p>
            <p className='cursor-pointer hover:text-[#F85875]'>About</p>
            <p className='cursor-pointer hover:text-[#F85875]'>Blog</p>
            <p className='cursor-pointer hover:text-[#F85875]'>Contact</p>
            <div className='flex justify-center'>
            <div className='flex items-center text-center w-max gap-3 bg-[#FB5875] text-white justify-center py-1 rounded-md px-3 mt-2'>
              <PiTelegramLogoLight />
              <p>Join Now</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Header;
