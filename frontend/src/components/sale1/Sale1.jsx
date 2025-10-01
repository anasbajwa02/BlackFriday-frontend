import React from 'react'
import "./Sale1.css"
import { Link } from 'react-router-dom'
const Sale1 = () => {
  return (
    <div className="sale1-container">
         <div class="sale1">
            <div class="box">

                <div class="content">

                <div class="sl-cnt1">Up To 50% Off</div>
                <div class="sl-cnt2">GRAB YOUR FAVORITES BEFORE THEY'RE GONE</div>
                <div class="sl-cnt3">You can trust us to bring you the latest technology at unbeatable prices. Don’t miss this limited-time opportunity to upgrade your audio game. Grab your perfect pair now!</div>
                
                <div class="sale-btn">
                <button><Link to="/shop">SHOP NOW</Link></button>
            </div>

            </div>

            

            <div class="product-img">
            <img src="/images/home/headset.png" alt="product image"/>

            </div>
            
        </div>
        </div>
    </div>
  )
}

export default Sale1