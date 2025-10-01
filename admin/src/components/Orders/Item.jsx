import React from 'react'
import "./Item.css"
const Item = ({items}) => {
  return (
   <div className="item-container">
           {items.map((item)=>(
            <div className="single-item">
        <h3>{item.name}</h3>
        <img src={item.image} alt="" width="80px" />
        <h3>Price: ${item.price}</h3>
        <h3>quantity: {item.quantity}</h3>
       </div>

           ))}
       

      


      
   </div>
  )
}

export default Item