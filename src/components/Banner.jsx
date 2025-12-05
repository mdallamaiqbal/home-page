import React from 'react'

const Banner = () => {
return (
<div>
    <section className="container  lg:mt-28 grid lg:grid-cols-2 gap-12 lg:gap-40 xl:gap-64 2xl:gap-96">
        <div className=" lg:w-md text-center lg:text-start ">
            <h1 className="text-4xl lg:text-6xl font-poppins font-semibold leading-normal ">Find The Best Fashion
                Style
                For You</h1>

            <p className=" pb-8 lg:pt-10 lg:pb-16 md:text-xl font-normal font-poppins ">Lorem ipsum dolor sit amet,
                consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar felis. At arcu
                ornare rhoncus, elementum non viverra. </p>

            <a
                className="p-4 lg:py-6 lg:px-24  font-semibold font-poppins md:text-2xl bg-black text-white rounded-xl">SHOP
                NOW</a>
        </div>
        <div className=" w-96 mx-auto  xl:w-96 2xl:w-lg">
            <img src="banner.png" className="w-full" alt="banner" />
        </div>
    </section>
</div>
)
}

export default Banner