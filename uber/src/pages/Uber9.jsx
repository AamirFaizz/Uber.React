
import React from 'react'
import { motion } from 'motion/react'

const Uber9 = () => {
    return (
        <div className='flex justify-between items-center px-42 mt-15'>
            <div className='w-1/2'>
                <h1 className='text-4xl font-bold font-serif tracking-wide'>Use your skills to earn <br />anytime, from anywhere</h1>
                <h4 className='mt-4 mb-4'>Turn your expertise into a remote earning opportunity with <br />Uber AI Solutions. Across all types of fields, our platform can <br />help you make the most of your skills.</h4>
                <div className='flex items-center gap-10'>
                    <motion.h2 whileTap={{ scale: 0.8 }} className='bg-black text-white rounded px-5 py-2 hover:bg-[#333] cursor-pointer'>
                        Sign up
                    </motion.h2>
                    <h2 className='border-b-2 border-[#dadada] hover:text-[#777] cursor-pointer'>Learn more</h2>
                </div>
            </div>

            <div className='w-1/2'>
                <img className='rounded h-125' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=2144/height=2144/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9hYzZiZGZjYy0yNTA1LTRhNDctOWE1OC00NjJmMjIwMDc2YmIucG5n" alt="" />
            </div>
        </div>
    )
}

export default Uber9