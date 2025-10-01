import React from 'react'
import "./Sale3.css"
import { Link } from 'react-router-dom'
const Sale3 = () => {
  return (
      <div class="sale3">
            <div class="sale3-box">
                <div class="text">
                <div class="text1"><h2>Limited-Time Offer</h2></div>
                <div class="text2"><h2>SAVE BIG: UP TO <span>60% OFF</span>  ON ALL HEADPHONES</h2></div>
                <div class="text3"><h2>ACT FAST BEFORE THEY'RE GONE
                </h2></div>
            </div>
            <div class="sale3-btn">
                <button><Link to="/shop">SHOP NOW</Link></button>
            </div>
            </div>
        </div>
  )
}

export default Sale3