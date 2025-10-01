import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const[cartUpdated,setCartUpdated] = useState(false)



/// add to cart 
   const handleAddToCart = async (productId,quantity) => {
  try {
    const res = await axios.post(
      "http://localhost:5000/addtocart",
      {
        productId: productId,
        quantity: quantity,
      },
      { withCredentials: true } //  send cookie only for this request
    );

    console.log("Cart updated:", res.data);
    alert(" Added to cart!");
    setCartUpdated(prev => !prev)
  } catch (err) {
    console.error("Error:", err.response?.data || err.message);
    alert(err.response?.data?.msg || "You need to login first");
  }
};
// get total amount
  let total = 0

  for (let i = 0 ; i<cartItems.length; i++){
    total += cartItems[i].quantity * cartItems[i].product.discount
  }
  console.log(total)



  //remove item from cart 

const removeFromCart = async (productId) => {
  try {
    const response = await axios.delete("http://localhost:5000/removefromcart", {
      data: { productId },      //  body goes inside "data"
      withCredentials: true,    //  cookies included
      headers: {
        "Content-Type": "application/json"
      }
    });

    setCartUpdated((prev) => !prev);
    setCartItems(response.data.cart);
    alert(response.data.msg); //  fix: use response.data.msg, not response.msg
  } catch (error) {
    console.error("Error removing item from cart:", error);
  }
};


  // Fetch cart from backend
 
  useEffect(() => {
      const fetchCart = async () => {
    try {
      const response = await axios.get("http://localhost:5000/cart", {
        withCredentials: true, // required for cookie-based auth
      });

      // The backend already sends Base64 images
      setCartItems(response.data.cart);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };


  
    fetchCart();
  }, [cartUpdated]);

  return (
    <CartContext.Provider value={{ cartItems ,handleAddToCart,total,removeFromCart}}>
      {children}
    </CartContext.Provider>
  );
};
