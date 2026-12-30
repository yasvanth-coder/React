import React from 'react'
import {memo} from 'react'
const Navbar = ({adjective, getAdjective}) => {
    console.log("Navbar rendered")
  return (
    <div>
      i am a {adjective} Navbar
      <button onClick={getAdjective}>Change Adjective</button>
    </div>
  )
}

export default memo(Navbar)
