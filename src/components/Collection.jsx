import React from 'react'

const Collection = () => {
return (
<div>
    <section className="mt-7 md:mt-14 lg:mt-28 container">
        <div>
            <div className="mb-5 lg:mb-10 text-center ">
                <h2 className="text-xl md:text-3xl lg:text-6xl font-bold font-poppins">New Collection</h2>
                <p className="  lg:py-10 lg:text-2xl font-normal font-poppins">Lorem ipsum dolor sit amet, consectetur
                    adipiscing elit.</p>
            </div>
            <div className="flex-col lg:flex-row flex justify-between items-center gap-8 lg:gap-16">
                <div className=" relative"><img src="collection1.png" alt="collection1" />
                    <a
                        className=" px-4 py-1 md:px-8 lg:px-20 lg:py-4 bg-white text-black text-2xl font-poppins font-normal  absolute bottom-11 left-1/2 -translate-x-1/2  rounded-2xl ">Sweater</a>
                </div>
                <div className="relative"><img src="collection2.png" alt="collection2" />
                    <a
                        className="px-4 py-1 md:px-8 lg:px-20 lg:py-4 bg-white text-black text-2xl font-poppins font-normal  absolute bottom-11 left-1/2 -translate-x-1/2  rounded-2xl ">Jeans</a>
                </div>
                <div className="relative">
                    <img src="collection3.png" alt="collection3" />
                    <a
                        className="px-4 py-1 md:px-8 lg:px-20 lg:py-4 bg-white text-black text-2xl font-poppins font-normal  absolute bottom-11 left-1/2 -translate-x-1/2 rounded-2xl ">Baskets</a>
                </div>
            </div>
        </div>
    </section>
</div>
)
}

export default Collection