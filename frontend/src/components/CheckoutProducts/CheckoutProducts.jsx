import React, { useContext } from 'react'
import "./CheckoutProducts.css"
import { CartContext } from '../../Context/CartContext'
import axios from 'axios'
const CheckoutProducts = ({formData}) => {
    
    const{cartItems ,total}= useContext(CartContext)

    const handelOrder= async()=>{
      try {
        const response = await axios.post("http://localhost:5000/order",
          {formData},{withCredentials:true}
        );
        alert(response.data.msg)
      } catch (error) {
        console.error("Order error:", error);
      alert("Failed to place order");
      }
    }
  return (
    <div className="CheckoutProducts-container">

        {
         cartItems.map((item)=>(
               <div className="CheckoutProduct-single">
            <img src={item.product.image} alt=""  width="80px"/>
            <h6 className='CheckoutProduct-single-quantity'>{item.quantity}</h6>
<h4 className="CheckoutProduct-single-name"> {item.product.name}</h4>
<h4 className="CheckoutProduct-single-price">${item.product.discount * item.quantity}</h4>

        </div>
         ))


        }
        <div className="subtotal"> <h5>Subtotal</h5> <h5>${total}</h5></div> <hr />
        <div className="total"><h5>Total</h5> <h5>${total}</h5></div> <hr />

        <button type='button' className='place-order' onClick={handelOrder}>Place Order ${total}</button>
       
    </div>
  )
}

export default CheckoutProducts