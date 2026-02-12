import React from 'react'
import Image from 'next/image'
import img1 from "../../../public/Images/homelastsec1.jpg"
import img2 from "../../../public/Images/homelastsec2.jpg"
import img3 from "../../../public/Images/homelastsec3.jpg"

const LastSection = () => {
    const lastSectionImg = [
        {
            img: img1,
            title: "Professional in-house assistants",
            subtitle: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
        },
        {
            img: img2,
            title: "Top Standard Studio",
            subtitle: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
        },
        {
            img: img3,
            title: "High Technology equipments",
            subtitle: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
        }
    ]

    return (
        <section className="py-10 md:py-16 lg:py-20">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center justify-center text-center mb-10 md:mb-16 lg:mb-20">
                    <h2 className="font-bold text-2xl md:text-3xl lg:text-4xl mb-4 md:mb-6">
                        FACILITIES
                    </h2>
                    <div className="bg-yellow-400 px-4 py-2 md:px-6 md:py-3 lg:px-8 lg:py-3">
                        <p className="font-semibold text-sm md:text-base lg:text-lg">
                            WE ONLY USE TOP TIER EQUIPMENTS
                        </p>
                    </div>
                </div>

                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 xl:gap-12">
                        {lastSectionImg.map((item, index) => (
                            <div 
                                key={index} 
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="relative w-full overflow-hidden rounded-lg mb-6 md:mb-8">
                                    <div className="aspect-square relative">
                                        <Image
                                            src={item.img}
                                            alt={item.title}
                                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />
                                    </div>
                                </div>
                                <div className="max-w-sm lg:max-w-md mx-auto">
                                    <h3 className="font-bold text-xl md:text-2xl mb-4 pb-3 border-b-2 border-yellow-400">
                                        {item.title}
                                    </h3>
                                    <p className="font-semibold text-gray-700 text-sm md:text-base leading-relaxed">
                                        {item.subtitle}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LastSection