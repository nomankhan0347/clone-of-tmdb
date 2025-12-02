import React from 'react'
import { FaSearch } from 'react-icons/fa'

function SearchBar() {
  return (
    <div><div className='bar'>
        <input type="text"  placeholder='Search for a movie, tv shows, person'/>
        <span id='baricon'><FaSearch/></span> 
        </div></div>
  )
}

export default SearchBar