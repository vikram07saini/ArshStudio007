import React from 'react'
import Image from 'next/image'
import aboutImg from "../../public/Images/aboutUsMain.jpg"
import Section1 from './Section1/Section1'
import Section3 from './Section3/Section3'
import AboutSection2 from './Section2/AboutSection2'
import Section4 from './Section4/Section4'

const Page = async () => {
  await new Promise((resolve) => {
    setTimeout(() => resolve(), 3000)
  })

  return (
    <>
      <div className="relative">
    
        <Image
          src={aboutImg}
          alt="About Us"
          className="object-cover transition-all duration-700 ease-in-out"
          width={2000}
          height={900}
        />
        <div className="absolute top-1/2 left-1/12 transform -translate-y-1/2">
          <h1 className="text-8xl font-bold text-white">About Us</h1>

          <div className="flex justify-center pt-3">
            <h6 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-yellow-500 bg-clip-text text-transparent">
              Know Us Better
            </h6>
          </div>
        </div>
      </div>
      <Section1 />
      <AboutSection2 />
      <Section4 />
      <Section3 />
    </>
  )
}

export default Page
