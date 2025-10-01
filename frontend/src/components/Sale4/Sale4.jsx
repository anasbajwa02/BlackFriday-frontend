import React from 'react'
import "./Sale4.css"
import { Link } from 'react-router-dom'
const Sale4 = () => {
  return (
    <div className="Sale4-container">
             <div class="sale4">
            <div class="t1"><h3>Black Friday Sale</h3></div>
            <div class="t2"><h3>SAVE BIG: UP TO <span>60% OFF</span>  ON ALL PRODUCTS</h3></div>
            <div class="t3"><p>Don’t miss this exclusive opportunity to embark on a journey of unbeatable savings and cutting-edge technology. 
                It’s time to secure the best deals and upgrade your experience, so seize the moment and start shopping now!</p>
            </div>
            <div class="sale4-btn">
                <button><Link to="/shop">SHOP NOW</Link></button>
            </div>
        </div>
    </div>
  )
}

export default Sale4