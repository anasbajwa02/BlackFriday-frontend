import React, { useContext } from 'react'
import "./ListItems.css"
import { ItemsContext } from '../../context/context'

const ListItems = () => {
  const { products, loading, error, handelDelete, msg } = useContext(ItemsContext)

  if (loading) {
    return <div style={{width:"100%",display:"flex",justifyContent:"center",alignItems:"center", fontSize:"20px"}}><h5 style={{color:"red" ,alignItems:"center"}}>Loading products...</h5></div> 
  }

  if (error) {
    return <div> <p style={{width:"100%",display:"flex",justifyContent:"center",alignItems:"center", fontSize:"20px"}}>{error}</p></div>
  }

  return (
    <div className="listItems-container">
      <p>{msg}</p>
      <div className="titels">
        <h3></h3>
        <h3>Image</h3>
        <h3>Name</h3>
        <h3>Price</h3>
        <h3>Discount</h3>
        <h3>Discount %</h3>
      </div>

      {[...products].reverse().map((pro, i) => (
        <div className="product-section" key={pro._id || i}>
          <h3 onClick={() => handelDelete(pro._id)}>x</h3>
          <img src={pro.image} alt={pro.name} width="80px" />
          <h2>{pro.name}</h2>
          <h2>${pro.price}</h2>
          <h2>${pro.discount}</h2>
          <h2>{Math.ceil(((pro.price - pro.discount) / pro.price) * 100)}%</h2>
        </div>
      ))}
    </div>
  )
}

export default ListItems
