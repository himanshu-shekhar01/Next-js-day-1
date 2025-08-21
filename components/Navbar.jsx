import React from 'react'
import './Navbar.css'
const Navbar = () => {
  return (
    <nav>
      <div className="left">Hacker_World</div>
      <div className="right">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
