import React from 'react'
import "./CheckoutForm.css"
const CheckoutForm = ({formData,setFormData}) => {
    const handelFormData = (e)=>{
      setFormData({...formData,[e.target.name]:e.target.value})

    }


  return (
  <div className="checkoutform-container">
    <h3>Delivery Info</h3>
    <form action="">
       <label htmlFor="">name 
       <input type="text" name='name' placeholder='name' required  onChange={handelFormData}/> 
       </label>

        <label htmlFor="">email </label>
       <input type="email" name='email' placeholder='email' required  onChange={handelFormData}/> 

        <label htmlFor="">address </label>
       <input type="text" name='address' placeholder='address' required onChange={handelFormData}/> 

        <label htmlFor="">city </label>
       <input type="text" name='city' placeholder='city' required onChange={handelFormData}/> 

        <label htmlFor="">zipcode </label>
       <input type="text" name='zipcode' placeholder='zipcode' onChange={handelFormData} /> 

        <label htmlFor="">phone </label>
       <input type="phone" name='phone' placeholder='phone' required onChange={handelFormData}/> 

       <label htmlFor="">payment </label>
       <input type="text" name='payment' placeholder='CASH' readOnly  /> 
      
    </form>
  </div>
  )
}

export default CheckoutForm