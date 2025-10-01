import React, { useState } from 'react'
import "../CSS/Checkout.css"
import CheckoutForm from '../components/CheckoutForm/CheckoutForm'
import CheckoutProducts from '../components/CheckoutProducts/CheckoutProducts'
const Checkout = () => {
 const [formData,setFormData]= useState({
     name: "",
    email: "",
    address: "",
    city: "",
    zipcode: "",
    phone: "",
 })
   
   
  return (
   <div className="checkout">
    <div className="checkout-logo">
        <img src="/images/logo.png" alt="logo" width="200px" />
        <hr />
    </div>
    <div className="deliver-components">
        <CheckoutForm formData={formData} setFormData={setFormData} ></CheckoutForm>
         <CheckoutProducts formData={formData}></CheckoutProducts>
    </div>
   </div>
  )
}

export default Checkout