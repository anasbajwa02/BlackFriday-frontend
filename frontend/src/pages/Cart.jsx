import React, { useContext } from 'react'
import "../CSS/Cart.css"
import Header from '../components/header/Header'
import { CartContext } from '../Context/CartContext'
import { Link } from 'react-router-dom'
const Cart = () => {

  const{cartItems ,total,removeFromCart}= useContext(CartContext)
  console.log(cartItems)
     

  return (
    <>
   
        <Header
       solgan=""
    title="CART"
        ></Header>

 <div className="cart">
     <div className="cart-products-section">
        <div className="cart-heading">
            <h3>Products</h3>
            <h3>Price</h3>
            <h3>Quantity</h3>
            <h3>Subtotals</h3>
        </div>


      
        
        {

          cartItems.length === 0 ? 
          <div className='go-to-shop'>
          <Link to="/shop" >Go To Shop</Link>
          </div>

          :
         
          
        cartItems.map((item,i)=>(
          
 <div className="cart-single-product" key={i}>

                 <h6 className='cross-btn' onClick={()=>removeFromCart(item.product._id)}>x</h6>
              <div className="single-product-info">
            <img src={item.product.image} alt="" width="80px" />
            <h5 className="cart-name">{item.product.name}</h5>
              </div>
           
            <h5 className="cart-price">${item.product.discount}</h5>
            <h5 className='cart-quantity'>{item.quantity}</h5>
            <h5 className='cart-subtotal'>${item.product.discount * item.quantity}</h5>

            

        </div>
        ))
        }
        
       

        
          
     </div>
     <div className="cart-total-section">
        <div className="cart-totals">CART TOTALS</div>
        <div className="calculation-section">
        <div className="subtotal"> <h5>Subtotal</h5> <h5>${total}</h5></div> <hr />
        <div className="total"><h5>Total</h5> <h5>${total}</h5></div> <hr />



       <div className="cart-total-btn">
  {cartItems.length > 0 ? (
    <Link to="/checkout">
      <button>PROCEED TO CHECKOUT</button>
    </Link>
  ) : (
    <button onClick={() => alert("Cart is empty")}>
      PROCEED TO CHECKOUT
    </button>
  )}
</div>

        </div>
     </div>
    </div>
    </>
    
  )
}

export default Cart