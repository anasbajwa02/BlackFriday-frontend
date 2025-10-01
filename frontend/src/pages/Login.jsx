import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../CSS/Login.css";

const Login = () => {
  const navigate = useNavigate();

  // States
  const [fullName, setFullName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [logEmail, setLogEmail] = useState("");
  const [logPassword, setLogPassword] = useState("");
  const [message, setMessage] = useState("");
  const [currentForm,setCurrentForm] = useState(false)


  // Helper → show msg for 2 sec
  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2000);
  };

  // Register handler
 const handleRegister = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post(
      "http://localhost:5000/users/register",
      {
        fullname: fullName,
        email: regEmail,
        password: regPassword,
      },
      { withCredentials: true }
    );
    showMessage(res.data.msg || "Registration successful");

    // Reset form fields
    setFullName("");
    setRegEmail("");
    setRegPassword("");
    navigate("/")
  
  } catch (err) {
    showMessage(err.response?.data?.msg || "Registration failed");
  }
};

// Login handler
const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post(
      "http://localhost:5000/users/login",
      {
        email: logEmail,
        password: logPassword,
      },
      { withCredentials: true }
    );
    showMessage(res.data.msg);

    // Reset login form fields
    setLogEmail("");
    setLogPassword("");
      navigate("/")
  } catch (err) {
    showMessage(err.response?.data?.msg || "Login failed");
  }
};


  

  return (
    <div className="form-container">
      <div className="logo-section">
        <div className="logo">
          <Link to="/">
          <img src="/images/logo.png" alt="logo" />
          </Link>
          
        </div>
        {/* <div className="logout-btn">
          <button onClick={handleLogout}>Logout</button>
        </div> */}
      </div>
 {message && (
        <p className="user-message">
          {message}
        </p>
      )}
      <div className="forms">

        {
          currentForm === true ? 

           <div className="registration-form">
          <h3 >
            Welcome to <span className="highlight" style={{color:"white"}}>Black</span>{" "}
            <span>Friday</span>
          </h3>
          <p>Create your account</p>
          <form onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Full Name"
              name="fullname"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <br />
            <input
              type="email"
              placeholder="Email"
              name="email"
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
              required
            />
            <br />
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
              required
            />
            <br />
            <input type="submit" value="Create My Account" style={{cursor:"pointer"}} />
          </form>
          <p>Already have an Account ? <span style={{color:'red', cursor:"pointer"}} onClick={()=> setCurrentForm(!currentForm)}>Login </span> </p>
        </div>

        :
  <div className="login-form">
          <h3>Login Your Account</h3>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              name="email"
              value={logEmail}
              onChange={(e) => setLogEmail(e.target.value)}
              required
            />
            <br />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={logPassword}
              onChange={(e) => setLogPassword(e.target.value)}
              required
            />
            <br />
            <input type="submit" value="Login" style={{cursor:"pointer"}} />
          </form>
          <p>Dont have an Account ? <span style={{color:'red', cursor:"pointer"}}  onClick={()=> setCurrentForm(!currentForm)}>Create Account</span></p>
        </div>

        }

       
       

        
      

      </div>

      {/* Response message */}
     
    </div>
  );
};

export default Login;
