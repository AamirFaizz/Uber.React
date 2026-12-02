
import React from 'react'
import { RiMapPin2Fill } from '@remixicon/react'
import { RiArrowDropDownLine } from '@remixicon/react'
import { motion } from 'motion/react'

const Uber5 = () => {
  return (
    <div className='flex justify-between items-center px-42 mt-25'>
        <div className='w-1/2'>
            <h1 className='text-4xl font-bold font-serif'>Planning your next<br />getaway?</h1>
            <h5 className='py-5'>From weekend road trip to international destination, we've got<br />you covered. Explore transport options, points of interest, and<br />more with our new City Hub.</h5>
            <h6 className='inline-block'>
                <motion.div whileTap={{scale:0.8}} className='flex bg-black text-white px-4 py-2 gap-3 rounded-full hover:bg-[#333]
                cursor-pointer'>
                    <RiMapPin2Fill/>
                    <RiArrowDropDownLine size={24}/>
                </motion.div>
            </h6>
        </div>
        <div className='w-1/2'>
            <img className='rounded' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=1048/height=699/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9hMDU4OGFmZS0wNjFlLTQ3OWQtYjczMC00ZGQ4NzJjZTM4NTIucG5n" alt="" />
        </div>
    </div>
  )
}

export default Uber5