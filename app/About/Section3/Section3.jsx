import React from 'react'
import { MdOutlineCameraAlt } from "react-icons/md"
import { PiFilmReelFill } from "react-icons/pi"
import { FaLightbulb } from "react-icons/fa6"

const Section3 = () => {
    const briefInfo = [
        {
            icon: <MdOutlineCameraAlt className="transition-all duration-500 hover:rotate-[360deg]" />,
            title: "Professional in-house assistants",
            subtitle: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove."
        },
        {
            icon: <PiFilmReelFill className="transition-all duration-500 hover:rotate-[360deg]" />,
            title: "Top Standard Studio",
            subtitle: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove."
        },
        {
            icon: <FaLightbulb className="transition-all duration-500 hover:rotate-[360deg]" />,
            title: "High Technology equipments",
            subtitle: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove."
        }
    ]

    return (
        <>
            <div className='hidden lg:flex justify-around p-6'>
                {briefInfo.map((item,index) => (
                    <div key={index} className='border-t-1 border-b-1 border-gray-300 p-10 flex flex-col items-center'>
                        <i className='text-6xl pb-5'>{item.icon}</i>
                        <div className='flex justify-center flex-col items-center'>
                            <h1 className='font-semibold text-xl pb-2'>{item.title}</h1>
                            <h1 className='text-lg text-gray-500'>{item.subtitle}</h1>
                        </div>
                    </div>
                ))}
            </div>
            <div className='lg:hidden'>
                <div className='flex flex-col md:flex-row justify-around p-4 md:p-6 gap-6 md:gap-8'>
                    {briefInfo.map((item,index) => (
                        <div 
                            key={index} 
                            className='border-t border-b border-gray-300 p-6 md:p-8 flex flex-col items-center'
                        >
                            <div className='text-5xl md:text-6xl pb-4 md:pb-5'>
                                {item.icon}
                            </div>
                            <div className='flex justify-center flex-col items-center text-center'>
                                <h1 className='font-semibold text-lg md:text-xl pb-2 md:pb-3'>{item.title}</h1>
                                <p className='text-gray-500 text-base md:text-lg'>{item.subtitle}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Section3