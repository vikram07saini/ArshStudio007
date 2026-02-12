"use client";
import { useEffect, useState, useRef } from "react";
import Counter from "@/Components/Counter"; 

export default function Section3() {
    const sectionRef = useRef(null);
    const [startCount, setStartCount] = useState(false);
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setStartCount(true);
                    }
                });
            },
            { threshold: 0.3 }
        );
        
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div>
            <section className="bg-black text-white p-8 md:p-16 lg:p-30" ref={sectionRef}>
                <div className="container mx-auto">
                    <div className="hidden lg:flex justify-between">
                        <div>
                            <h2 className="font-extrabold text-4xl">
                                <Counter target={240000} start={startCount}/>
                            </h2>
                            <p className="font-bold pt-5 text-2xl opacity-70">
                                Photos Taken
                            </p>
                        </div>
                        <div>
                            <h2 className="font-extrabold text-4xl"> 
                                <Counter target={1700} start={startCount}/>
                            </h2>
                            <p className="font-bold pt-5 text-2xl opacity-70">
                                Happy Clients
                            </p>
                        </div>
                        <div>
                            <h2 className="font-extrabold text-4xl">
                                <Counter target={10000} start={startCount}/>
                            </h2>
                            <p className="font-bold pt-5 text-2xl opacity-70">
                                Working Hours
                            </p>
                        </div>
                        <div>
                            <h2 className="font-extrabold text-4xl ml-10">
                                <Counter target={15} start={startCount}/>
                            </h2>
                            <p className="font-bold text-2xl mt-7 opacity-70">
                                Current Projects
                            </p>
                        </div>
                    </div>
                    <div className="lg:hidden">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
                            <div className="text-center">
                                <h2 className="font-extrabold text-3xl md:text-4xl">
                                    <Counter target={240000} start={startCount}/>
                                </h2>
                                <p className="font-bold pt-3 md:pt-5 text-lg md:text-xl opacity-70">
                                    Photos Taken
                                </p>
                            </div>
                            <div className="text-center">
                                <h2 className="font-extrabold text-3xl md:text-4xl"> 
                                    <Counter target={1700} start={startCount}/>
                                </h2>
                                <p className="font-bold pt-3 md:pt-5 text-lg md:text-xl opacity-70">
                                    Happy Clients
                                </p>
                            </div>
                            <div className="text-center">
                                <h2 className="font-extrabold text-3xl md:text-4xl">
                                    <Counter target={10000} start={startCount}/>
                                </h2>
                                <p className="font-bold pt-3 md:pt-5 text-lg md:text-xl opacity-70">
                                    Working Hours
                                </p>
                            </div>
                            <div className="text-center">
                                <h2 className="font-extrabold text-3xl md:text-4xl">
                                    <Counter target={15} start={startCount}/>
                                </h2>
                                <p className="font-bold pt-3 md:pt-5 text-lg md:text-xl opacity-70">
                                    Current Projects
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}