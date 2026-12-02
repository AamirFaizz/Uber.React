
import React from 'react'
import { motion } from 'motion/react'

const Uber6 = () => {
  return (
    <div className='flex justify-between items-center px-42 gap-35 mt-20'>
        <div className='w-1/2'>
            <img src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=2144/height=2144/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy85NjRkZDNkMS05NGU3LTQ4MWUtYjI4Yy0wOGQ1OTM1M2I5ZTAucG5n" alt="" />
        </div>
        <div className='w-1/2'>
            <h1 className='text-3xl font-bold font-serif tracking-tight leading-10'>Drive when you want, make<br />what you need</h1>
            <h3 className='mt-5 mb-5'>Make money on your schedule with deliveries or rides—or both. You can use your own car or choose a rental through Uber.</h3>
            <div className='flex justify-between items-center'>
                <motion.a whileTap={{scale:0.8}} className='bg-black text-white rounded px-5
                py-2 hover:bg-[#333]'>Get started</motion.a>

                <h3 className='border-b-2 border-[#dadada] cursor-pointer hover:text-[#666]'>Already have an account? Sign in</h3>
            </div>
        </div>
    </div>
  )
}

export default Uber6