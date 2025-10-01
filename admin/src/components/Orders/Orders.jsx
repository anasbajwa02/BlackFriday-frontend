import React, { useContext } from 'react'
import "./Orders.css"
import Item from './Item'
import { OrderContext } from '../../context/OrderContext'

const Orders = () => {

const {orders,loading} =  useContext(OrderContext)

if (loading) {
    return <div style={{width:"100%",display:"flex",justifyContent:"center",alignItems:"center", fontSize:"20px"}}><h5 style={{color:"red" ,alignItems:"center"}}>Loading Orders...</h5></div> 
  }
   

  return (
    orders.length === 0 
    ?
    <div style={{width:"100%",display:"flex",justifyContent:"center",alignItems:"center", fontSize:"20px"}}><h5 style={{color:"red" ,alignItems:"center"}}>No Order found</h5></div> 

    :

   <div className="order-container">

    {[...orders].reverse().map((order)=>(

       <div className="order-info">
        <div className="order-id">Order Id : {order._id}</div>
        
          <div className="user-info"> 
            <h5>User Information</h5>
            <h5>UserId: {order.user._id}</h5>
            <h5>UserName: {order.user.fullname}</h5>
            <h5>UserEmail: {order.user.email}</h5>
          </div>
          <div className="item">
          <div className="delivery-info">
            <h4>Name: <span>{order.deliveryInfo.name}</span> </h4>
            <h4>Email: <span>{order.deliveryInfo.email}</span> </h4>
            <h4>Address: <span>{order.deliveryInfo.address}</span> </h4>
            <h4>city: <span>{order.deliveryInfo.city}</span> </h4>
            <h4>ZipCode: <span>{order.deliveryInfo.zipcode}</span> </h4>
            <h4>Phone: <span>{order.deliveryInfo.phone}</span> </h4>

          </div>
          <Item items={order.items}></Item>
          </div>

          <div className="total-amount">Total Amount: ${order.total}</div>
      </div>

    ))}
     
   </div>
  )
}

export default Orders