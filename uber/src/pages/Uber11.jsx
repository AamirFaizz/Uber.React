
import React from 'react'
import { RiLinkedinBoxFill } from '@remixicon/react'
import { RiYoutubeFill } from '@remixicon/react'
import { RiInstagramLine } from '@remixicon/react'
import { RiTwitterXLine } from '@remixicon/react'
import { RiGlobalLine } from '@remixicon/react'
import { RiMapPin2Fill } from '@remixicon/react'

const Uber11 = () => {
  return (
    <div className='bg-black text-white px-42'>
        <h1 className='text-3xl pt-15 mb-6 cursor-pointer inline-block'>Uber</h1>
        <h2 className='pb-12 cursor-pointer'>Visit Help Center</h2>
          <div className='flex gap-40'>
            <div>
              <h1 className='mb-3 text-xl font-semibold'>Company</h1>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>About us</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Our offering</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Newsroom</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Investor</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Blog</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Careers</h3>
              <h3 className='text-sm cursor-pointer hover:text-[#999]'>Uber One</h3>
            </div>
            
            <div>
              <h1 className='mb-3 text-xl font-semibold'>Products</h1>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Ride</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Drive</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Eat</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Uber for Business</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Uber Freight</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Gift cards</h3>
              <h3 className='text-sm cursor-pointer hover:text-[#999]'>Uber Health</h3>
            </div>

            <div>
              <h1 className='mb-3 text-xl font-semibold'>Global citizenship</h1>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>safety</h3>
              <h3 className='text-sm cursor-pointer hover:text-[#999]'>Sustainability</h3>
            </div>

            <div>
              <h1 className='mb-3 text-xl font-semibold'>Travel</h1>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Reserve</h3>
              <h3 className='mb-3 text-sm cursor-pointer hover:text-[#999]'>Airports</h3>
              <h3 className='text-sm cursor-pointer hover:text-[#999]'>Cities</h3>
            </div>
          </div>

          <div className='flex items-center justify-between'>
              <div className='flex mt-12 mb-15'>
                <div className='hover:bg-[#222] p-3 -ml-3 rounded cursor-pointer'><RiLinkedinBoxFill color="rgba(255,255,255,1)" size={16}/>
                </div>
                <div className='hover:bg-[#222] p-3 rounded cursor-pointer'><RiYoutubeFill color="rgba(255,255,255,1)" size={16}/>
                </div>
                <div className='hover:bg-[#222] p-3 rounded cursor-pointer'><RiInstagramLine color="rgba(255,255,255,1)" size={16}/>
                </div>
                <div className='hover:bg-[#222] p-3 rounded cursor-pointer'><RiTwitterXLine color="rgba(255,255,255,1)" size={16}/>
                </div>
              </div>

              <div className='flex gap-6'>
                <div className='flex items-center gap-1.5 hover:bg-[#222] rounded px-2 py-1.5'>
                <RiGlobalLine color="rgba(255,255,255,1)" size={18} className='cursor-pointer'/>
                <h4 className='text-sm cursor-pointer'>English</h4>
                </div>

                <div className='flex items-center gap-1.5 hover:bg-[#222] rounded px-2 py-1.5'>
                <RiMapPin2Fill color="rgba(255,255,255,1)" size={18} className='cursor-pointer'/>
                <h4 className='text-sm cursor-pointer'>San Francisco Bay Area</h4>
                </div>
              </div>
          </div>
          
            <div className='flex items-center gap-5 -mt-13'>
              <img className='h-30 w-30 cursor-pointer' src="https://tb-static.uber.com/prod/udam-assets/07335cd8-47d5-51a0-a07b-125195eb4cea.svg"/>
              <img className='h-30 w-30 cursor-pointer' src="https://tb-static.uber.com/prod/udam-assets/e723f2d5-90c4-5d3b-ad4d-c36fa5597879.svg"/>
            </div>

              <div className='flex justify-between items-center'>
                <div>
                  <h4 className='text-sm text-[#888]'>© 2026 Uber Technologies Inc.</h4>
                </div>
                <div className='flex text-sm text-[#888] gap-4'>
                  <h4 className='hover:text-white'>Privacy</h4>
                  <h4 className='hover:text-white'>Accessibility</h4>
                  <h4 className='hover:text-white'>Terms</h4>
                </div>
              </div>
    </div>
  )
}

export default Uber11