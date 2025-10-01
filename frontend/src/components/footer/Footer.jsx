import React from 'react'
import { Link } from 'react-router-dom'
import "./Footer.css"
const Footer = () => {
  return (
   <div className="footer-container">
   
    <div className="footer-nav">
       <ul>
  <li><Link to="/" style={{ textDecoration: "none", color: "white" }}>Home</Link></li>
  <li><Link to="/shop" style={{ textDecoration: "none", color: "white" }}>Shop</Link></li>
  <li><Link to="/about" style={{ textDecoration: "none", color: "white" }}>About</Link></li>
  <li><Link to="/contact" style={{ textDecoration: "none", color: "white" }}>Contact</Link></li>
</ul>

    </div>

     <div className="footer-title">
        Copyright © 2025 Black Friday | Powered by Black Friday
    </div>

    
   </div>
  )
}

export default Footer