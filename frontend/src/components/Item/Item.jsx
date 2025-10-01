import React from 'react'
import { Link } from 'react-router-dom'
import "./Item.css"
const Item = (props) => {
  return (
    <div className="item">
      
       <Link to={`/product/${props.id}`}>
        <img src={props.image} alt="" loading='lazy'   onClick={window.scrollTo(0,0)}/>
        </Link>

        <h6 className="discount">
  -{Math.round(((props.price - props.discount) / props.price) * 100)}%
</h6>
         <p>{props.name}</p>
         <div className="item-prices">
            <h6 className='discount-price'>${props.price}</h6>
            <h6 className='orignal-price'>${props.discount}</h6>

         </div>
    </div>
  )
}

export default Item