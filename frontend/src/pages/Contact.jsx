import React, { useState } from "react";
import Header from "../components/header/Header";
import "../CSS/Contact.css";
import { FaLocationDot, FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import axios from "axios";

const Contact = () => {
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    phone: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  // handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await axios.post("http://localhost:5000/message", form, {
        headers: { "Content-Type": "application/json" }
      });
      console.log(res.data); // see what backend returned
      setStatus("Message sent successfully!");

         setTimeout(() => {
          setStatus("");
        }, 2000);

      setForm({ fullname: "", email: "", phone: "", message: "" }); // clear form
    } catch (error) {
      console.error(error);
      setStatus("Failed to send message.");
    }
    
  };

  return (
    <>
      <Header slogan="Let's Talk" title="CONTACT US" />

      <div className="conatct-body">
        <div className="personal-details">
          <div className="explain">
            <div className="gt-in-tch">
              <h2>GET IN TOUCH</h2>
            </div>
            <div className="exp">
              <p>
                Have questions or need assistance? Click the 'Contact Us' icon
                to get in touch with our friendly and responsive customer support
                team.
              </p>
            </div>
          </div>

          <div className="detail">
            <div className="dtl1">
              <FaLocationDot className="icons" />
              &nbsp;<span>ADDRESS</span>
              <div className="idtls">
                MODEL TOWN, LAHORE, PUNJAB PAKISTAN.
              </div>
            </div>
            <div className="dtl2">
              <FaPhone className="icons" />
              &nbsp;<span>PHONE</span>
              <div className="idtls">+92300000000</div>
            </div>
            <div className="dtl3">
              <MdEmail className="icons" />
              &nbsp;<span>EMAIL</span>
              <div className="idtls">anas03154297874@gmail.com</div>
            </div>
          </div>
        </div>

        {/* form part */}
        <div className="form">
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label>
            <br />
            <input
              type="text"
              id="name"
              placeholder="Enter Your Name"
              name="fullname"
              value={form.fullname}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email:</label>
            <br />
            <input
              type="email"
              id="email"
              placeholder="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="phone">Phone:</label>
            <br />
            <input
              type="number"
              id="number"
              placeholder="Phone Number"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <label htmlFor="msg">Message:</label>
            <br />
            <input
              type="text"
              id="msg"
              placeholder="Type Your Message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
            />

            <input type="submit" value="Send" className="btn1" />
          </form>

          {status && <p>{status}</p>}
        </div>
      </div>
    </>
  );
};

export default Contact;
