import React from 'react'
import './navbar.css'

import logo from '../assets/logo.png'
const Navbar = () => {
  return (
    <div className='nav'>
      <img width="80" src={logo} alt='logo' className='logo'/>

      <ul>
        <li><a href='#Home'>Home</a></li>
        <li><a href='#About'>About</a></li>
        <li><a href='#Skills'>Skills</a></li>
        <li><a href='#Projects'>Projects</a></li>
        <li><a href='#Contact'>Contact</a></li>
           <button className='btn'>Hire Me</button>
      </ul>
   
        
    </div>
  )
}

export default Navbar
