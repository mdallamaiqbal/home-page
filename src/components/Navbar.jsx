import React from 'react'

const Navbar = () => {
return (
<div>
    <nav className="container flex flex-col md:flex-row flex-wrap lg:flex-nowrap gap-5 lg:gap-0 justify-between items-center mt-14">
        <div><a><img src="/logo.png" alt="logo" /></a></div>
        <div>
            <ul className="flex flex-col md:flex-row items-center font-semibold font-poppins text-2xl gap-14">
                <li><a className="hover:text-yellow-400 transition-all duration-300">Men</a></li>
                <li><a className="hover:text-yellow-400 transition-all duration-300">Woman</a></li>
                <li><a className="hover:text-yellow-400 transition-all duration-300">Kids</a></li>
                <li><a className="hover:text-yellow-400 transition-all duration-300">Collection</a></li>
                <li><a className="hover:text-yellow-400 transition-all duration-300">Trends</a></li>
            </ul>
        </div>
        <div className="flex gap-2.5">
            <a
                className="text-2xl font-poppins border-2 border-amber-200 font-semibold py-2.5 px-7 rounded-xl hover:bg-yellow-400 transition-all duration-300">Login</a>
            <a
                className="text-2xl font-poppins border-2 border-amber-200 font-semibold py-2.5 px-7 rounded-xl hover:bg-yellow-400 transition-all duration-300">Sign
                up</a>
        </div>
    </nav>
</div>
)
}

export default Navbar