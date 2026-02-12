import React from 'react'
import Image from 'next/image'
import heroSection3Img from "../../../public/Images/herosection4.jpg"
import { PiFilmReelFill } from "react-icons/pi";
import Link from 'next/link';
import { FaLongArrowAltLeft } from "react-icons/fa";

const Section3 = () => {
  return (
    <>
      <div className='hidden lg:flex justify-between items-center bg-black relative'>
        <div>
          <Image
            src={heroSection3Img}
            alt="hero section black img"
            className="object-cover"
            width={600}
            height={600}
          />
        </div>
        <div className='mr-30'>
          <h1 className='font-extrabold text-8xl text-gray-800 blur-xs'>PRODUCTION</h1>
        </div>
        <h1 className='absolute text-gray-300 right-50 font-bold text-5xl'>PRODUCTION SERVICES</h1>
        <h1 className='absolute text-gray-400 right-120 bottom-95 text-xl font-semibold'>Advertise. Filiming. You name it</h1>
        <div className='absolute text-white w-[700] right-30 bottom-40 flex gap-10 items-center'>
          <i className='text-8xl text-gray-400'><PiFilmReelFill /></i>
          <h1 className='text-lg text-gray-400'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean. A small river named Duden flows by their place and supplies it with the necessary regelialia. It is a paradisematic country, in which roasted parts of sentences .</h1>
        </div>
        <div className='absolute right-130 bottom-25 flex gap-2 items-center'>
          <Link className='text-yellow-500 font-semibold' href="/About">LEARN MORE </Link>
          <i className='text-2xl text-yellow-400'><FaLongArrowAltLeft /></i>
        </div>
      </div>
      <div className='lg:hidden bg-black py-8 md:py-12'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-6 md:mb-8 opacity-30'>
            <h1 className='font-extrabold text-4xl md:text-6xl text-gray-800'>PRODUCTION</h1>
          </div>
          <div className='relative w-full max-w-md mx-auto mb-8 md:mb-10'>
            <div className='relative aspect-square'>
              <Image
                src={heroSection3Img}
                alt="production services"
                fill
                className='object-cover rounded-xl'
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>
          </div>
          <div className='text-center'>
            <h1 className='text-gray-300 font-bold text-2xl md:text-4xl mb-2 md:mb-3'>
              PRODUCTION SERVICES
            </h1>
            <h2 className='text-gray-400 text-base md:text-xl font-semibold mb-4 md:mb-6'>
              Advertise. Filming. You name it
            </h2>
            <div className='flex flex-col md:flex-row gap-4 md:gap-6 items-center mb-6 md:mb-8 p-4 md:p-0'>
              <div className='flex-shrink-0'>
                <PiFilmReelFill className='text-5xl md:text-6xl text-gray-400' />
              </div>
              <p className='text-gray-400 text-sm md:text-base'>
                Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean. A small river named Duden flows by their place and supplies it with the necessary regelialia.
              </p>
            </div>
            <div className='flex items-center justify-center gap-2'>
              <Link className='text-yellow-500 font-semibold text-base md:text-lg' href="/About">
                LEARN MORE
              </Link>
              <FaLongArrowAltLeft className='text-xl md:text-2xl text-yellow-400' />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Section3