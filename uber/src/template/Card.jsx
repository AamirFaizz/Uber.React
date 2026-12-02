
import React from 'react'
import { motion, scale } from 'motion/react'

const Card = (props) => {
  return (
    <>
    <div className='bg-[#f0f0f0] rounded flex justify-between h-34'>
     <div className='px-3 py-2'>
        <h1 className='text-sm font-semibold'>{props.name}</h1>
        <h1 className='text-[12px] font-light mt-2'>{props.text}</h1>
        <motion.h1 whileHover={{backgroundColor:'#f0f0f0'}} whileTap={{scale:0.8}} className='mt-4 bg-white rounded-full inline-block px-3 py-1 cursor-pointer'>{props.bottom}</motion.h1>
            </div>
                <div>
                  <img className='h-26 w-47 items-center flex' src={props.img} alt=""/>
                </div>
    </div>
    </>
  )
}
export default Card
