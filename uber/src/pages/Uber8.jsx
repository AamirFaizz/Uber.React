
import React from 'react'
import { motion } from 'motion/react'

const Uber8 = () => {
  return (
    <div className='flex justify-between items-center px-42 gap-25'>
        <div className='w-1/2'>
            <img src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=1104/height=1104/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8xODM0ZTZmZC0zM2UzLTRjOTUtYWQ3YS1mNDg0YThjODEyZDcuanBn" alt="" />
        </div>

        <div className='w-1/2'>
            <h1 className='text-3xl font-bold'>Make money by renting out <br />your car</h1>
            <h4 className='mt-4 mb-4'>Connect with thousands of drivers and earn more per week with Uber’s free fleet management tools.</h4>
            <motion.h3 whileTap={{scale:0.8}} className='bg-black text-white px-6 py-2 hover:bg-[#777] inline-block rounded cursor-pointer'>Get started</motion.h3>
        </div>
    </div>
  )
}

export default Uber8