import React from 'react'
import Image from 'next/image'
import img1 from "../../../public/Images/studioLastImg1.jpg"
import img2 from "../../../public/Images/studioLastImg2.jpg"
import img3 from "../../../public/Images/studioLastImg3.jpg"
import img4 from "../../../public/Images/studioLastImg4.jpg"
import img5 from "../../../public/Images/studioLastImg5.jpg"

const RateSection4 = () => {
    const images = [
        { img: img1 },
        { img: img2 },
        { img: img3 },
        { img: img4 },
        { img: img5 }
    ]

    return (
        <>
            <div className='hidden lg:flex justify-center bg-black p-10'>
                {images.map((item,index) => (
                    <div key={index} className='p-2'>
                        <Image
                            src={item.img}
                            alt='lens photos'
                            className='object-contain hover:transition-transform duration-300 hover:scale-110'
                            width={500}
                            height={500}
                        />
                    </div>
                ))}
            </div>
            <div className='lg:hidden bg-black py-6 md:py-8'>
                <div className='container mx-auto px-4'>
                    <div className='hidden md:grid md:grid-cols-3 gap-2 md:gap-4'>
                        {images.map((item,index) => (
                            <div key={index} className='relative aspect-square overflow-hidden rounded-lg'>
                                <Image
                                    src={item.img}
                                    alt='lens photos'
                                    fill
                                    className='object-cover hover:scale-110 transition-transform duration-300'
                                    sizes="(max-width: 1024px) 33vw, 500px"
                                />
                            </div>
                        ))}
                    </div>
                    <div className='md:hidden overflow-x-auto pb-4'>
                        <div className='flex gap-3 min-w-min px-2'>
                            {images.map((item,index) => (
                                <div key={index} className='flex-shrink-0'>
                                    <div className='relative w-40 h-40 overflow-hidden rounded-lg'>
                                        <Image
                                            src={item.img}
                                            alt='lens photos'
                                            fill
                                            className='object-cover hover:scale-110 transition-transform duration-300'
                                            sizes="160px"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default RateSection4