import React, { useState } from 'react'
import "./Login.css"
import axios from 'axios'

const Login = () => {
  const [logEmail, setLogEmail] = useState("");
  const [logPassword, setLogPassword] = useState("");
  const [message, setMessage] = useState("");

  const handelLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/owner/login",
        { email: logEmail, password: logPassword },
        { withCredentials: true }
      );

      setMessage(res.data.msg); // ✅ update state only after response
    } catch (error) {
      setMessage(error.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="login-container">
      {message && <p>{message}</p>}
      <form onSubmit={handelLogin}>
        <input
          type="email"
          required
          placeholder="Enter Email"
          value={logEmail}
          onChange={(e) => setLogEmail(e.target.value)}
        />
        <input
          type="password"
          required
          placeholder="Enter Password"
          value={logPassword}
          onChange={(e) => setLogPassword(e.target.value)}
        />
        <input type="submit" value="Login" />
      </form>
    </div>
  );
};

export default Login;
