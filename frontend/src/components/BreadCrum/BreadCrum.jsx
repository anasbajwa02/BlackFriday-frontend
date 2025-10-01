import React from 'react'
import "./BreadCrum.css"

const BreadCrum = (props) => {
  
  return (
    <div className="bread-crum">
       <p>Home{props.product.category}/{props.product.name}</p>
       <p>{props.name}</p>
    </div>
  )
}

export default BreadCrum