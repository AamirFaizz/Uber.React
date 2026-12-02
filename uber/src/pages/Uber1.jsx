
import React from 'react'
import { RiMapPin2Fill } from '@remixicon/react'
import { RiTimeFill } from '@remixicon/react'
import { RiArrowDropDownLine } from '@remixicon/react'
import { RiAddCircleFill } from '@remixicon/react'
import { RiArrowRightUpLine } from '@remixicon/react'
import { RiCheckboxIndeterminateFill } from '@remixicon/react'
import { motion, scale } from "motion/react"

const Uber1 = () => {
  return (
     <div className='flex justify-between px-42 mt-30'>
      <div className='items-center'>
        <h2 className='flex font-serif'><RiMapPin2Fill className='mt-1 mr-1.5' size={16}/>Gaya, IN <span className='underline ml-2 text-[#444]'>Change city</span></h2>
        <h3 className='text-5xl font-bold font-serif mt-2 mb-2 leading-14'>Go anywhere with <br />Uber</h3>
        <h4 className='inline-flex items-center cursor-wait mt-3 bg-[#f0f0f0] px-5 py-2 rounded-full font-semibold hover:bg-[#dadada]'><RiTimeFill size={18} className='mr-2 mt-1'/>pickup now<RiArrowDropDownLine size={29} className='mt-1 ml-0.5'/></h4>
        <h5 className='flex items-center cursor-not-allowed font-semibold bg-[#f0f0f0] px-5 py-3.5 rounded mt-5'><RiAddCircleFill size={18} className='mr-2'/><span className='text-[#888]'>Pickup location</span> <RiArrowRightUpLine size={22} className='ml-65'/></h5>
        <h6 className='flex items-center cursor-not-allowed font-semibold bg-[#f0f0f0] px-5 py-3.5 rounded mt-3.5'><RiCheckboxIndeterminateFill size={16} className='mr-2'/><span className='text-[#888]'>Dropoff location</span></h6>
        <div className='flex items-center justify-between mt-4'>


          <motion.h2 whileTap={{scale:0.8}} className='bg-black text-white px-5.5 py-2.5 rounded
          font-semibold text-md cursor-pointer hover:bg-[#333]'>see prices</motion.h2>
          
          {/* <motion.a whileTap={{scale:0.8}} href='https://m.uber.com/go/home?marketing_vistor_id=a3f6900d-d2d2-4d87-a2b6-93e6d1554b84&uclick_id=71834021-48be-49ff-9bdf-87385416fec4' className='bg-black text-white px-5.5 py-2.5 rounded
          font-semibold text-md cursor-pointer hover:bg-[#333]'>see prices</motion.a> */}


          <h3 className='border-b-2 border-[#dadada] hover:text-[#666] cursor-pointer'>Log in to see your recent activity</h3>
        </div>
      </div>

      <div>
        <h3 className='bg-[url(https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=1344/height=1344/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9jZTczNjUzMy1iMWE0LTQ3ZjktOTk0OS0zNWEzZGUyNTkyYzk=)] h-110 w-105 bg-cover rounded'>
          <div className='flex items-center justify-between px-8'>
              <h1 className='mt-95  px-3 py-2 rounded font-semibold bg-linear-to-bl to-red-300 from-red-500 cursor-pointer'>Ready to travel?</h1>
              <h1 className='mt-95 bg-white text-black rounded-full px-3 py-2 font-semibold
              hover:bg-[#dadada] cursor-pointer'>Schedule
              ahead</h1>
          </div>
        </h3>
      </div>
    </div>
  )
}

export default Uber1