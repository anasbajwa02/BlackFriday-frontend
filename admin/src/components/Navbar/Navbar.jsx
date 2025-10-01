import React, { useContext } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { ItemsContext } from "../../context/context";
import { OrderContext } from "../../context/OrderContext";

const Navbar = () => {
 const {products} = useContext(ItemsContext)
 const {orders} = useContext(OrderContext)
  return (
    <div className="navbar-container">
      <ul>
        <li>
          <Link to="/AddItems">Add Items</Link>
        </li>
        <li>
        <p className="items-length">{products.length}</p>
          <Link to="/ListItems">List Items</Link>
        </li>
        <li>
        <p className="items-length">{orders.length}</p>

          <Link to="/Orders">Orders</Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
