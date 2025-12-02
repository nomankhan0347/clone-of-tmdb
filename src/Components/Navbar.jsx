import React from 'react'
import {FaPlus, FaBell, FaSearch,FaUserCircle} from "react-icons/fa"
function Navbar() {
  return (
    <div>
      <nav className='navbar'>
      <h1 className='logo'>TMDB</h1>
      <div className='lgstyle'></div>
      <ul className='ullist'>
        <li className='list'>Movies</li>
        <li className='list'>TV Shows</li>
        <li className='list'>People</li>
        <li className='list'>More</li>
      </ul>
      <ul className='sidelogo'>
        <li className='sidelogoin'><FaPlus/></li>
        <li className='sidelogoin'><FaBell/></li>
        <li className='sidelogoin'><FaUserCircle/></li>
        <li className='sidelogoin'><FaSearch/></li>
        
      </ul>
      </nav>
    </div>
  )
}

export default Navbar