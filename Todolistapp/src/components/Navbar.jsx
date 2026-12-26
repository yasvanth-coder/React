import React from 'react'

function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-yellow-300 text-black p-4 py-4">
      <div className="logo">
        <span className="font-bold text-xl">iTask</span>
      </div>
      <ul className="flex gap-8 mx-9">
        <li className="cursor-pointer hover:font-bold transition-all">Home</li>
        <li className="cursor-pointer hover:font-bold transition-all">your task</li>
      </ul>
    </nav>
  )
}

export default Navbar


