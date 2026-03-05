import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center gap-3 fixed top-0 left-0 w-full z-10 md:px-20 px-5 h-17 bg-[rgb(18,18,62)]'>
      <img src="./lobo.png" alt="" className='md:w-12 w-10 md:h-12 h-10 border-none rounded-full' />
      <ul className='flex md:space-x-7 space-x-3 items-center'>
        <li><a href="#home" className='no-underline text-slate-50 md:text-lg text-sm font-medium transition-colors duration-300 ease-in-out hover:text-sky-400'>Home</a></li>
        <li><a href="#about" className='no-underline text-slate-50 md:text-lg text-sm font-medium transition-colors duration-300 ease-in-out hover:text-sky-400'>About</a></li>
        <li><a href="#skills" className='no-underline text-slate-50 md:text-lg text-sm font-medium transition-colors duration-300 ease-in-out hover:text-sky-400'>Skills</a></li>
        <li><a href="#projects" className='no-underline text-slate-50 md:text-lg text-sm font-medium transition-colors duration-300 ease-in-out hover:text-sky-400'>Projects</a></li>
        <li><a href="#education" className='no-underline text-slate-50 md:text-lg text-sm font-medium transition-colors duration-300 ease-in-out hover:text-sky-400'>Education</a></li>
      </ul>
    </div>
  )
}

export default Navbar
