import React from 'react'

const Footer = () => {
return (
<div>
    <footer className="bg-[#CFA485] text-white rounded-t-none rounded-b-xl shadow-lg  px-8 md:px-16 py-16 ">
        <div className="flex flex-col lg:flex-row justify-center items-start  xl:gap-20">
            <div className="max-w-md">
                <h2 className=" text-4xl lg:text-6xl  font-bold mb-6 w-80">
                    Best Seller Product
                </h2>
                <p className=" text-xl lg:text-2xl leading-relaxed mb-8 text-[#f9f9f9] max-w-md pb-10">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac neque, velit tortor quam at donec etiam
                    bibendum sagittis. Libero tempor, lacus amet, scelerisque neque mauris odio risus nec. Nisl,
                    parturient at morbi morbi sit arcu. At integer maecenas tortor non lectus.
                </p>
                <button
                    className="bg-black text-white font-semibold px-24 py-6 rounded-md hover:bg-[#222] transition cursor-pointer font-poppins">
                    SEE MORE
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex flex-wrap gap-8 pt-3">
                    <div className="bg-white text-black rounded-t-4xl overflow-hidden shadow-md  w-[300px]">
                        <img src="/footer_img_1.png" alt="Sweater Shirt" className="w-full  object-cover " />
                        <div className="p-2">
                            <img src="/star.jpg" alt="" className="pb-3 pl-4" />
                            <h4 className="font-semibold text-base mb-1 font-poppins pl-4">Sweater Shirt</h4>
                            <p className="text-2xl">
                                <span className="line-through text-gray-400 mr-6 font-poppins pl-5">$45.99</span>
                                $35.99
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap gap-8 pt-3">
                    <div className="bg-white text-black rounded-t-4xl overflow-hidden shadow-xl w-[300px]">
                        <img src="/footer_img_2.png" alt="Sweater Shirt" className="w-full  object-cover" />
                        <div className="p-2">
                            <img src="/star.jpg" alt="" className="pb-3 pl-4" />
                            <h4 className="font-semibold text-base mb-1 font-poppins pl-4">Pants fashion</h4>
                            <p className="text-2xl">
                                <span className="line-through text-gray-400 mr-6 font-poppins pl-5">$45.99</span>
                                $35.99
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
</div>
)
}

export default Footer