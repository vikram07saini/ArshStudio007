import React from 'react'
import { IoMail } from "react-icons/io5"
import { IoCall } from "react-icons/io5"
import Image from 'next/image'
import StudioRate2 from "../../../public/Images/StudioRate2.jpg"

const RateSection3 = () => {
  return (
    <>
      <div className="hidden lg:flex flex-col items-center bg-black pt-30">
        <h1 className='text-white text-3xl font-bold text-center'>ANY QUESTIONS? FEEL FREE TO CALL US.</h1> 
        <div className='flex gap-5 pt-3 items-center'>
          <h1 className='text-white text-xl'>+1-2345-2234 </h1>
          <i className='text-white text-xl'><IoCall /></i>
          <h1 className='text-white text-xl'> sales@goodlayers.co </h1>
          <i className='text-white text-xl'><IoMail /></i>
        </div>
      </div>
      <div className='lg:hidden bg-black py-12 md:py-16'>
        <div className='container mx-auto px-4'>
          <div className='flex flex-col items-center'>
            <h1 className='text-white text-2xl md:text-3xl font-bold text-center mb-4 md:mb-6'>
              ANY QUESTIONS? FEEL FREE TO CALL US.
            </h1> 
            <div className='flex flex-col sm:flex-row gap-4 md:gap-5 items-center justify-center'>
              <div className='flex items-center gap-2'>
                <h1 className='text-white text-lg md:text-xl'>+1-2345-2234 </h1>
                <IoCall className='text-white text-lg md:text-xl' />
              </div>
              <div className='flex items-center gap-2'>
                <h1 className='text-white text-lg md:text-xl'> sales@goodlayers.co </h1>
                <IoMail className='text-white text-lg md:text-xl' />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='hidden lg:flex bg-black pt-30 justify-center gap-2 items-center'>
        <Image
          src={StudioRate2}
          alt='camera lens photo'
          className='object-cover'
          width={500}
          height={500}
        />
        <div className=''>
          <p className='text-white text-2xl w-[400] m-5 font-extrabold'>I HAVE PHOTOGRAPHED WEDDING, STREET, EVENTS THROUGHOUT THE UNITED KINGDOM AS WELL AS EUROPE, ASIA.</p>
          <h2 className='text-black p-2 font-semibold bg-yellow-400'>WE ARE A TEAM OF PROFESSIONAL PHOTOGRAPHERS</h2>
          <ul className='m-5'>
            <li className='text-white pb-2'>
                ⭐Professional in-house assistants
            </li>
            <li className='text-white pb-2'>
                ⭐Top Standard Studio
            </li>
            <li className='text-white pb-2'>
              ⭐High Technology equipments
            </li>
            <li className='text-white'>
              ⭐Best Location
            </li>
          </ul>
        </div>
      </div>
      <div className='lg:hidden bg-black py-8 md:py-12'>
        <div className='container mx-auto px-4'>
          <div className='flex flex-col md:flex-row items-center gap-6 md:gap-8'>
            <div className='w-full md:w-1/2'>
              <div className='relative w-full aspect-square max-w-md mx-auto'>
                <Image
                  src={StudioRate2}
                  alt='camera lens photo'
                  fill
                  className='object-cover rounded-lg'
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className='w-full md:w-1/2'>
              <p className='text-white text-lg md:text-xl lg:text-2xl font-extrabold mb-4 md:mb-6'>
                I HAVE PHOTOGRAPHED WEDDING, STREET, EVENTS THROUGHOUT THE UNITED KINGDOM AS WELL AS EUROPE, ASIA.
              </p>
              <h2 className='text-black p-3 md:p-4 font-semibold bg-yellow-400 text-center md:text-left mb-4 md:mb-6'>
                WE ARE A TEAM OF PROFESSIONAL PHOTOGRAPHERS
              </h2>
              <ul className='space-y-2 md:space-y-3'>
                <li className='text-white text-base md:text-lg flex items-center'>
                  <span className='mr-2'>⭐</span>Professional in-house assistants
                </li>
                <li className='text-white text-base md:text-lg flex items-center'>
                  <span className='mr-2'>⭐</span>Top Standard Studio
                </li>
                <li className='text-white text-base md:text-lg flex items-center'>
                  <span className='mr-2'>⭐</span>High Technology equipments
                </li>
                <li className='text-white text-base md:text-lg flex items-center'>
                  <span className='mr-2'>⭐</span>Best Location
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default RateSection3