import React from 'react'
import "./Header.css"
import {Link} from "react-router-dom"
const Header = () => {
  return (
    <>
    <div className="Header-container">
        <div className="logo">
            <img src="/logo.png" alt="" width="200px" />
        </div>
        <div className="login">
           <Link to="login">Login</Link>
        </div>
                  </div>
                  <hr />
                  </>
                  
  )
}

export default Header