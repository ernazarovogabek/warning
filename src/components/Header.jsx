import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { HiMenu, HiX } from 'react-icons/hi'

const Header = () => {
  const [open, setOpen] = useState(false)

  return (
    <div className="header bg-yellow-400 max-w-full p-4">
      <div className="max-w-[1500px] mx-auto flex justify-between items-center">

        
        <h1 className="font-bold text-xl">LOGO</h1>

        
        <ul className="hidden md:flex gap-6">
          <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/">Home</NavLink></li>
          <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/about">About</NavLink></li>
          <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/contact">Contact</NavLink></li>
          <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/blog">Blog</NavLink></li>
          <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/info">Info</NavLink></li>
        </ul>

        
        <div className="hidden md:block">
          <button className="w-32 h-10 bg-blue-500 rounded-2xl text-white">Sign Up</button>
        </div>

       
        <div className="md:hidden flex items-center">
          <button onClick={() => setOpen(!open)}>
            {open ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

     
      {open && (
        <ul className="md:hidden flex flex-col text-center gap-4 mt-4 px-4">
          <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/" onClick={() => setOpen(false)}>Home</NavLink></li>
          <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/about" onClick={() => setOpen(false)}>About</NavLink></li>
          <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/contact" onClick={() => setOpen(false)}>Contact</NavLink></li>
          <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/blog" onClick={() => setOpen(false)}>Blog</NavLink></li>
          <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/info" onClick={() => setOpen(false)}>Info</NavLink></li>
          <li><button className="w-full h-10 bg-blue-500 rounded-2xl text-white">Sign Up</button></li>
        </ul>
      )}
    </div>
  )
}

export default Header
