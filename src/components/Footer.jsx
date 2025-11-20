import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='bg-[#4d4d4d] max-w-full p-4'>
      <div className='max-w-[1500px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0'>

        <h1 className='text-white font-bold text-xl'>logoo</h1>

        <ul className='flex flex-col sm:flex-row gap-4 sm:gap-8 text-white text-center'>
          <NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/">Home</NavLink>
          <NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/about">About</NavLink>
          <NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/contact">Contact</NavLink>
          <NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/blog">Blog</NavLink>
          <NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/info">Info</NavLink>
        </ul>

        <button className='w-40 h-10 bg-blue-500 rounded-2xl text-white mt-4 md:mt-0'>Sign up</button>

      </div>
    </div>
  )
}

export default Footer
