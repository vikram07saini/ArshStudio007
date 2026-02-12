import React from 'react'

const LastSection2 = () => {
  const brands = [
    "SEASONS",
    "Rellox",
    "MERCEDEZ",
    "BlueAmp",
    "Gimbo"
  ]

  return (
    <div className='bg-black py-12 md:py-16 lg:py-20'>
      <div className='container mx-auto px-4'>
        <div className='flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16 xl:gap-20'>
          {brands.map((brand, index) => (
            <div 
              key={index}
              className='flex-shrink-0'
            >
              <p className='text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center transition-all duration-300 hover:text-yellow-400 hover:scale-105'>
                {brand}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LastSection2