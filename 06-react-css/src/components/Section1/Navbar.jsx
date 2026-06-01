import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center py-8 px-18'>
        <h4 className='bg-black text-white uppercase px-6 py-2 rounded-full hover:bg-gray-400 hover:text-emerald-800'>Target Audience</h4>
        <button className='bg-gray-200 px-6 py-2 uppercase rounded-full tracking-widest text-sm hover:bg-cyan-900 hover:text-blue-300 transition-all duration-300'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar