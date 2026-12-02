
import React from 'react'
import { RiCalendarEventLine } from '@remixicon/react'
import { RiTimeLine } from '@remixicon/react'
import { RiLayoutTopFill } from '@remixicon/react'
import { motion } from 'motion/react'

const Uber4 = () => {
  return (
    <div className='px-42'>
      <h1 className='text-4xl font-bold font-serif mt-18 mb-5'>Plan for later</h1>
      <div className='flex justify-between w-4/5 gap-35'>
        <div className='bg-[#9dcdd6] h-77 rounded pl-14 w-800'>
            <h1 className='text-3xl font-bold mt-10'>Get your ride right with Uber Reserve Now</h1>
            <h1 className='text-sm mt-6 font-semibold'>Choose date and time</h1>
            <div className='flex gap-47 mt-1 text-[#666] font-semibold'>
                <h1>Date</h1>
                <h1>Time</h1>
            </div>
            <div className='flex gap-5 justify-between'>
                <input className='bg-white rounded px-8 py-2 cursor-pointer' type="date" />
                <input className='bg-white rounded px-16 py-2 mr-14 cursor-pointer' type="time" />
            </div>
            <motion.h1 whileTap={{scale:0.8}} className='bg-black rounded text-white text-xl font-semibold inline-block px-47 py-2 mt-6 hover:bg-[#333] tracking-wider cursor-pointer'>Next</motion.h1>
        </div>

        <div className='flex items-center border border-[#dadada] w-full px-9 rounded'>
            <div>
                <div>
                    <h1 className='text-xl font-semibold'>Benefits</h1>
                    <div className='flex items-center gap-4 text-nowrap mt-8 leading-5'>
                        <RiCalendarEventLine />
                        <h1 className='border-b-2 border-[#dadada] pb-1'>Choose your exact pickup time up <br />to 90 days in advance.</h1>
                    </div>
                    <div className='flex items-center gap-4 text-nowrap mt-5 leading-5'>
                        <RiTimeLine/>
                        <h1 className='border-b-2 border-[#dadada] pb-1 w-full'>Extra wait time included to meet <br />your ride.</h1>
                    </div>
                    <div className='flex items-center gap-4 text-nowrap mt-5 leading-5'>
                        <RiLayoutTopFill />
                        <h1 className='border-b-2 border-[#dadada] pb-1 w-full'>Cancel at no charge up to 60 <br />minutes in advance.</h1>
                    </div>
                </div>
                <h1 className='border-b-2 border-[#777] border-dotted inline-block mt-4 cursor-pointer hover:text-[#666]'>See terms</h1>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Uber4
