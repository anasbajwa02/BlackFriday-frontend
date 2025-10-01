import React, { useContext, useState ,useEffect} from 'react'
import "./Header.css"
import { MdShoppingBag, MdAccountCircle } from "react-icons/md";
import { IoMenu } from "react-icons/io5";
import { NavLink, Link } from 'react-router-dom';
import { CartContext } from '../../Context/CartContext';
import axios from 'axios';

const Header = (props) => {
  const { cartItems } = useContext(CartContext);
  const [message, setMessage] = useState("");
  const [isLoggedIn, setIsloggedIn] = useState(false);
  const[myAccount,setMyAccount] = useState("")
  const [hamburger,setHamburger] = useState(false)


useEffect(() => {
  axios.get("http://localhost:5000/checkcookie", { withCredentials: true })
    .then((res) =>{
      setIsloggedIn(res.data.loggedIn);
      setMyAccount(res.data.user);
    }
    )
    .catch(() => setIsloggedIn(false));
}, []);

console.log(myAccount)

  // logout functionality  
  const handleLogout = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users/logout", {
        withCredentials: true,
      });
      showMessage(res.data.msg || "You are logged out");
      setIsloggedIn(false);
    } catch (err) {
      showMessage("Logout failed");
    }
  };

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="header-container">
      {message && <p className="user-message">{message}</p>}
      
      <div className="nav-bar">
        <div className="logo">
          <Link to="/">
          <img src="/images/logo.png" alt="logo" />
          </Link>
        </div>

        <ul className="nav-btns">
          <li><NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink></li>
          <li><NavLink to="/shop" className={({ isActive }) => isActive ? "active" : ""}>Shop</NavLink></li>
          <li><NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>About</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink></li>
        </ul>

        <div className="side-btns">
          {
            isLoggedIn ? 
            <h5 className='user-name'>{myAccount.fullname}</h5>
            :
            ""
          }
          <div className="profile-wrapper">
            <Link className='login-icon'><MdAccountCircle /></Link>

            <div className="profile-btns">
              <ul className='profile-ul'>
                {!isLoggedIn ? (
                  <Link to="/login"><li>Login</li></Link>
                ) : (
                  <>
                    {/* <Link to="/myaccount"><li>My Account</li></Link> */}
                    <h6 className='user-info'>Name: <span>{myAccount.fullname}</span></h6>
                    <h6 className='user-info'>Email: <span>{myAccount.email}</span></h6>
                    <li onClick={handleLogout}>Logout</li>
                  </>
                )}
              </ul>
            </div>
          </div>

          <Link to="/cart" className='cart-icon'>
          <p className='cart-length'>{cartItems.length}</p>

            <MdShoppingBag />
          </Link>
         
        </div>
        
      </div>

      
           <div className="hamburger" onClick={()=> setHamburger(!hamburger)}>
            <IoMenu  className='menu-icon'/>
            <ul className={hamburger === false ? "hamburger-unactive" : ""} >
              <li className='hamburgur-li'>
                <Link to="/" style={ {fontSize:"14px"}}>Home</Link>
              </li>
              <li className='hamburgur-li'>
                <Link to="/shop" style={ {fontSize:"14px"}}>Shop</Link>
              </li>
              <li className='hamburgur-li'>
                <Link to="/about"style={ {fontSize:"14px"}} >About</Link>
              </li>
              <li className='hamburgur-li'>
                <Link to="/contact" style={ {fontSize:"14px"}}>Contact</Link>
              </li>
            </ul>
          </div>


      <div className="header-content">
        <h4 className="slogan">{props.slogan}</h4>
        <div className="title">{props.title} <span>{props.remains}</span></div>
      </div>
    </div>
  )
}

export default Header
