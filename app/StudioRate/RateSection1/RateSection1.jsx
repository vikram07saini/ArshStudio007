import React from 'react'
import Image from 'next/image'
import StudioRateMain from "../../../public/Images/StudioRateMain.jpg"

const RateSection1 = () => {
  return (
    <div className="relative w-full flex justify-center items-center bg-black min-h-[400px] md:min-h-[500px] lg:h-[600px]">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={StudioRateMain}
          alt="studiorate main image"
          fill
          className="object-cover blur-sm md:blur-sm"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40 md:bg-black/30"></div>
      </div>
      <div className="relative z-10 text-center px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-0 lg:mt-40 max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4">
          STUDIO RATE
        </h1>
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-yellow-400 mb-4 md:mb-6 lg:mb-8">
          Check the rate that suit your work
        </h2>

        <div className="space-y-2 md:space-y-3">
          <p className="text-white text-sm sm:text-base md:text-lg font-semibold px-2 sm:px-0">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
          </p>
          <p className="text-white text-sm sm:text-base md:text-lg font-semibold px-2 sm:px-0">
            there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics.
          </p>
          <p className="text-white text-sm sm:text-base md:text-lg font-semibold px-2 sm:px-0">
            A large language ocean. A small river named Duden flows by their place.
          </p>
          <p className="text-white text-sm sm:text-base md:text-lg font-semibold px-2 sm:px-0">
            It supplies it with the necessary regelialia.
          </p>
        </div>
        <div className="mt-6 md:mt-8 lg:hidden">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-6 rounded-full transition-colors duration-300">
            View Rates
          </button>
        </div>
      </div>
    </div>
  )
}

export default RateSection1