
import React from 'react'
import { Link } from 'react-router-dom'
import { RiArrowDownSLine } from '@remixicon/react'
import { RiGlobalLine } from '@remixicon/react'

const Header = () => {
  return (
    <div className='flex bg-black text-white justify-between items-center px-29 py-3 fixed top-0 left-0
    w-full'>
      <div className='flex gap-6 items-center'>
        <Link to={'/'} className='text-xl'>Uber</Link>
        <Link to={'/ride'} className='text-sm font-semibold'>Ride</Link>
        <Link to={'/drive'} className='text-sm font-semibold'>Drive</Link>
        <Link to={'/business'} className='text-sm font-semibold'>Business</Link>
        <Link to={'/about'} className='flex gap-1 text-sm font-semibold mt-0.5'>About <RiArrowDownSLine />
        </Link>
      </div>
      <div className='flex items-center gap-6.5 tracking-tighter'>
        <Link to={'/en'} className='text-sm font-semibold flex items-center gap-2'><RiGlobalLine
          size={16} /> EN</Link>
        <Link to={'/help'} className='text-sm font-semibold'>Help</Link>
        <Link to={'/login'} className='text-sm font-semibold'>Log in</Link>
        <Link to={'/signup'} className='text-sm font-semibold bg-white rounded-full text-black
                px-2.5 py-1.5'>Sign up</Link>
      </div>
    </div>
  )
}
export default Header


