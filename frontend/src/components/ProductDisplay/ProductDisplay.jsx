import React, { useContext, useState } from 'react'
import "./ProductDisplay.css"
import ZoomImage from './ZoomEffect';
import axios from "axios"
import { CartContext } from '../../Context/CartContext';



const ProductDisplay = (props) => {
  const {handleAddToCart} = useContext(CartContext)
    
   const [quantity, setQuantity] = useState(1);

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrement = () => {
    setQuantity(quantity + 1);
  };

 

  return (
    <>
    <div className="product-display">
                
      <ZoomImage src={props.product.image} alt="Product" className="product-display-image" />
        
    
        <div className="details">
            <div className="product-category">
                {props.product.category}
            </div>
            <div className="product-name">
                {props.product.name}
            </div>
            <div className="pricing">
                <h4 className="old-price">${props.product.price}</h4>
                <h4 className='new-price'>${props.product.discount}</h4>
            </div>
           <div className="description">
            {props.product.description}
           </div>
           <div className="product-btns">
            <div className="quantity-selector">
      <button onClick={handleDecrement}>-</button>
      <span>{quantity}</span>
      <button onClick={handleIncrement}>+</button>
    </div>
    <div className="cart-btn">
        <button onClick={()=>handleAddToCart(props.product._id,quantity)}>ADD TO CART</button>
    </div>
    </div>
<hr />
        </div>
    </div>
    </>
  )
}

export default ProductDisplay