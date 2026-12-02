
import React from 'react'
import { motion } from 'motion/react'

const Uber3 = () => {
  return (
    <div className='flex items-center justify-between px-42 gap-5 mt-12'>
       <div>
        <h1 className='text-3xl font-extrabold font-serif leading-11'>Log in to see your account<br />details</h1>
        <h3 className='mt-4'>View past trips, tailored suggestions, support resources,<br />and more.</h3>
        <div className='flex justify-between items-center'>
            <motion.h4 whileTap={{scale:0.8}} className='hover:bg-[#333] mt-4 bg-black rounded text-white
            px-5 py-3 cursor-pointer'>Log in to your account</motion.h4>
            <h5 className='mt-4 mr-1 border-b-2 border-[#dadada] hover:text-[#666] cursor-pointer'>Create an account</h5>
        </div>
       </div>
       <div>
        <img className='h-90' src="https://tb-static.uber.com/prod/udam-assets/850e6b6d-a29e-4960-bcab-46de99547d24.svg" alt="" />
       </div>
    </div>
  )
}

export default Uber3
