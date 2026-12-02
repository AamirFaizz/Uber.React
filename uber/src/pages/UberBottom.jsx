
import React from 'react'
import { motion } from 'motion/react'

const UberBottom = () => {
  return (
    <motion.div whileTap={{ scale: 0.8 }} className='bg-black m-4 text-white rounded py-3 flex items-center justify-center hover:bg-[#222]'>
      <h1 className='text-sm font-semibold'>See prices</h1>
    </motion.div>
  )
}

export default UberBottom