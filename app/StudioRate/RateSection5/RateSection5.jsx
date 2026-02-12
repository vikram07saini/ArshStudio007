import React from 'react'
import Image from 'next/image'
import AboutSection4Img from "../../../public/Images/AboutSection4img.jpg"
import { RiDoubleQuotesL } from "react-icons/ri"

const Section5 = () => {
  return (
    <>
      <div className='hidden lg:flex justify-around py-20'>
        <div className='w-[600] flex items-center gap-10'>
          <i className='mb-60 text-yellow-400 text-8xl'><RiDoubleQuotesL /></i>
          <div>
            <p className='text-3xl font-bold'>
              Studio X provide the best photo studio service I have ever used. Our client was really happy with the outcome and we will definitely come back again!
            </p>
            <p className='mt-6 text-xl font-light'>Michael Smithx</p>
            <span className='mt-3 text-2xl font-light'>
              Apple Co.
            </span>
          </div>
        </div>
        <div className='mt-5'>
          <Image
            src={AboutSection4Img}
            alt="Men Model Pic"
            className='object-cover'
            width={300}
            height={300}
          />
        </div>
      </div>
      <div className='lg:hidden bg-white py-10 md:py-16'>
        <div className='container mx-auto px-4'>
          <div className='flex flex-col md:flex-row items-center gap-8 md:gap-12'>
            <div className='order-2 md:order-1 w-full md:w-1/2 flex justify-center'>
              <div className='relative w-48 h-48 md:w-64 md:h-64 lg:w-[300px] lg:h-[300px]'>
                <Image
                  src={AboutSection4Img}
                  alt="Men Model Pic"
                  fill
                  className='object-cover rounded-full md:rounded-lg'
                  sizes="(max-width: 768px) 192px, (max-width: 1024px) 256px, 300px"
                />
              </div>
            </div>
            <div className='order-1 md:order-2 w-full md:w-1/2'>
              <div className='flex items-start gap-4 md:gap-6'>
                <div className='flex-shrink-0'>
                  <RiDoubleQuotesL className='text-5xl md:text-6xl text-yellow-400' />
                </div>
                <div>
                  <p className='text-xl md:text-2xl lg:text-3xl font-bold mb-4 md:mb-6'>
                    Studio X provide the best photo studio service I have ever used. Our client was really happy with the outcome and we will definitely come back again!
                  </p>
                  <div>
                    <p className='text-lg md:text-xl font-light'>Michael Smithx</p>
                    <span className='text-xl md:text-2xl font-light block mt-2'>
                      Apple Co.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Section5