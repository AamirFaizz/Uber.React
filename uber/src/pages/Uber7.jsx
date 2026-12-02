
import React from 'react'
import { motion } from 'motion/react'

const Uber7 = () => {
  return (
    <div className='flex justify-between items-center px-42 gap-30'>
        <div className='w-1/2'>
            <h1 className='text-4xl font-bold font-serif leading-12'>The Uber you know, <br />reimagined for business</h1>
            <h5 className='mt-4 mb-4'>Uber for Business is a platform for managing global rides and <br />meals, and local deliveries, for companies of any size.</h5>
            <div className='flex items-center gap-38'>
                <motion.h3 whileTap={{scale : 0.8}} className='bg-black text-white px-5 py-2 rounded cursor-pointer
                hover:bg-[#333]'>Get started</motion.h3>
                <h3 className='border-b-2 border-[#dadada] hover:text-[#777] cursor-pointer'>Check out our solutions</h3>
            </div>
        </div>

        <div className='w-1/2'>
          <img src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=2144/height=2144/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy83NmJhZjFlYS0zODVhLTQwOGMtODQ2Yi01OTIxMTA4NjE5NmMucG5n" alt="" />
        </div>
    </div>
  )
}

export default Uber7