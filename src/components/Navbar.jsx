import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className='bg-gray-700 text-2xl text-white flex justify-center gap-5 lg:gap-20 p-8 '>
            <Link to='/' className='relative group transition'>
            <span>Home</span>
            <span className='absolute bg-pink-600 left-0 -bottom-1 w-0 h-0.5 transition-all duration-700 group-hover:w-full'></span>
            </Link>
            <Link to='/about' className='relative group transition'>
            <span>About</span>
            <span className='absolute bg-pink-600 left-0 -bottom-1 w-0 h-0.5 transition-all duration-700 group-hover:w-full'></span>
            </Link>
            <Link to='/contact' className='relative group transition'>
            <span>Contact</span>
            <span className='absolute bg-pink-600 left-0 -bottom-1 w-0 h-0.5 transition-all duration-700 group-hover:w-full'></span>
            </Link>
        </div>
    )
}

export default Navbar