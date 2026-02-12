import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import img1 from "../../../public/Images/section4Img1.jpg"
import img2 from "../../../public/Images/section4Img2.jpg"
import img3 from "../../../public/Images/section4Img3.jpg"
import img4 from "../../../public/Images/section4Img4.jpg"
import img5 from "../../../public/Images/section4Img5.jpg"
import img6 from "../../../public/Images/section4Img6.jpg"

const Section4 = () => {
    const Images =[
        { img: img1 },
        { img: img4 },
        { img: img5 },
        { img: img2 },
        { img: img3 },
        { img: img6 }
    ];

    return (
        <>
            <div className='hidden lg:flex justify-between items-center'>
                <div className='w-[400] p-10'>
                    <h1 className='text-black font-bold text-xl pb-6'>OUR WORKS</h1>
                    <p className='text-black text-lg'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of theocean.</p>
                    <hr className='border-1 mt-2 mb-2 text-yellow-400'/>
                    <Link className='font-semibold text-sm hover:text-yellow-400' href="/Gallery">VIEW ALL WORKS</Link>
                </div>
                <div className='grid grid-cols-3'>
                    {Images.map((item,index) => (
                        <div key={index} className='object-cover overflow-hidden'>
                            <Image
                                src={item.img}
                                alt="gallery images"
                                width={350}
                                height={350}
                                className='transition-transform duration-300 hover:scale-110 w-full h-full'
                            />
                        </div>
                    ))}
                </div>   
            </div>
            <div className='lg:hidden'>
                <div className='p-6 md:p-8 text-center md:text-left'>
                    <h1 className='text-black font-bold text-xl md:text-2xl pb-4'>OUR WORKS</h1>
                    <p className='text-black text-base md:text-lg mb-4'>
                        Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of theocean.
                    </p>
                    <div className='flex justify-center md:justify-start'>
                        <Link className='font-semibold text-sm md:text-base hover:text-yellow-400 border-b border-yellow-400 pb-1' href="">
                            VIEW ALL WORKS
                        </Link>
                    </div>
                    <hr className='border-1 mt-4 mb-6 text-yellow-400'/>
                </div>
                <div className='grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 px-4 md:px-6 pb-6 md:pb-8'>
                    {Images.map((item,index) => (
                        <div key={index} className='relative aspect-square overflow-hidden'>
                            <Image
                                src={item.img}
                                alt="gallery images"
                                fill
                                className='object-cover transition-transform duration-300 hover:scale-110'
                                sizes="(max-width: 768px) 50vw, 33vw"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Section4