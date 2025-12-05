import React from 'react'

const Fasion = () => {
return (
<div>
    <section className=" m-32 xl:m-50  lg:pb-24">
        <div className="container mx-auto px-6">
            <div className="flex flex-col 2xl:flex-row items-center justify-between xl:gap-32">
                <div
                    className=" 2xl:flex-1 2xl:relative flex items-center flex-col 2xl:flex-row justify-center xl:px-28">
                    <img src="/group.png" alt="group"
                        className=" 2xl:absolute inset-0 m-auto w-64 opacity-80 z-0 object-contain 2xl:-translate-8/9  2xl:-right-full" />

                    <img src="/fashion_since.png" alt="fashion model"
                        className=" 2xl:relative z-10 w-full rounded-tl-[100px]  2xl:-translate-x-32 2xl:translate-y-4" />
                </div>

                <div className=" flex-1 gap-12">
                    <h1
                        className="font-bold sm:text-4xl text-center 2xl:text-start xl:text-7xl xl:leading-tight text-black mt-5 xl:mt-0 mb-8 font-frank ">
                        Best Fashion <br /> Since 2010
                    </h1>
                    <p
                        className="text-black font-semibold text-center 2xl:text-start text-sm md:text-xl xl:text-2xl font-poppins mb-12 2xl:max-w-md 2xl:pb-32 ">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar
                        felis. At arcu ornare rhoncus, elementum non viverra.</p>
                    <div className=" 2xl:relative">
                        <div
                            className="bg-[#F9E6C7] w-sm mx-auto lg:w-4xl lg:h-60 rounded-2xl py-8  flex-col lg:flex-row flex items-center justify-between text-center font-poppins shadow-sm pb-5 2xl:absolute sm:bottom-4 2xl:bottom-11 2xl:right-1/3 2xl:-translate-x-1 2xl:translate-y-11/12 px-20">
                            <div>
                                <h3 className=" text-3xl lg:text-5xl font-bold text-black font-podkova pt-9">2010</h3>
                                <p className="text-black text-xs lg:text-xl mt-2 font-medium font-poppins pb-4">Founded
                                </p>
                            </div>
                            <div className="border-r-2 border-black  h-32 "></div>
                            <div>
                                <h3 className="text-3xl lg:text-5xl font-bold text-black font-podkova pt-9">5000+</h3>
                                <p className="text-black text-xs lg:text-xl mt-2 font-medium font-poppins pb-4">Product
                                    Sold</p>
                            </div>
                            <div className="border-r-2 text-black  h-32"></div>
                            <div>
                                <h3 className="text-3xl lg:text-5xl font-bold text-black font-podkova pt-9">4500+</h3>
                                <p className="text-black text-xs lg:text-xl mt-2 font-medium font-poppins pb-4">Best
                                    Reviews</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </section>
</div>
)
}

export default Fasion