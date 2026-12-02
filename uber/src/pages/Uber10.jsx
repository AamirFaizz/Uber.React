
import React from 'react'
import { RiArrowRightLine } from '@remixicon/react'
import { motion } from 'motion/react'

const Uber10 = () => {
    return (
        <div className='bg-[#f6f6f6] mt-15 px-42 pb-15'>
            <h1 className='text-4xl font-serif font-bold mb-6 pt-12 tracking-tight'>It’s easier in the apps</h1>
            <div className='flex items-center justify-between gap-13'>
                <div className='flex items-center w-1/2 bg-white cursor-pointer'>
                    <div>
                        <img className='h-40 w-40 p-4' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=2304/height=2304/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9hNTk5ODZhZC0wZDlmLTQzOTYtODUzOS0zODliY2U5N2Y1NzkucG5n" alt="" /></div>
                    <div>
                        <h1 className='text-2xl font-bold'>Download the Uber app</h1>
                        <h2>Scan to download</h2></div>
                    <motion.div className='ml-6' whileHover={{ x: 10 }} transition={{ type: 'spring', stiffness: 300 }}>
                        <RiArrowRightLine />
                    </motion.div>
                </div>

                <div className='flex items-center w-1/2 bg-white cursor-pointer'>
                    <div>
                        <img className='h-40 w-40 p-5' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=2304/height=2304/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9jODQ2NmEyNy1kMzBjLTUxNGEtOTZmMi1lMDlmMThmYWY4MDYucG5n" alt="" />
                    </div>
                    <div>
                        <h1 className='text-2xl font-bold'>Download the Drive app</h1>
                        <h2>Scan to download</h2>
                    </div>
                    <motion.div className='ml-6' whileHover={{ x: 10 }} transition={{ type: 'spring', stiffness: 300 }}>
                        <RiArrowRightLine />
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Uber10