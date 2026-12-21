import React, {useEffect} from 'react'

function Navbar({color}) {
    useEffect(() => {
        alert("color was changed")
    }, [color])

    return () => {
      alert("Navbar component is unmounting")
    }
    
  return (
    <div>
      i am navbar of {color} color hehe...
    </div>
  )
}

export default Navbar

