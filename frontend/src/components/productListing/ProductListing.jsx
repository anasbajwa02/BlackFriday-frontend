import React, { useContext } from 'react'
import "./ProductListing.css"
// import products from "../../../public/assets/ListPproducts.js"
import Item from '../Item/Item.jsx'
import { ProductContext } from '../../Context/Context.jsx'
const ProductListing = () => {
   const {products} = useContext(ProductContext);
    console.log(products)
  return (
   <div className="productlisting-container">
      <div class="product-listing">

            <div class="info">
                <div class="info1"><h2>Unbelievable Discounts Await You</h2></div>
                <div class="info2"><h2>BLACK FRIDAY MADNESS IS HERE! </h2></div>
            </div>
            
            <div class="shape">
                <div class="sh"></div>
            </div>
        </div>
        <div className="products">
            {[...products].reverse().slice(0,4).map((item,i)=>{
                return <Item key={i} id={item._id} name={item.name} image={item.image} price={item.price} discount={item.discount}></Item>
            })}
        </div>
   </div>

  )
}

export default ProductListing
