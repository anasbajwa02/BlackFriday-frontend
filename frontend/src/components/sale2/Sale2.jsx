import React from 'react'
import "./Sale2.css"
import { Link } from 'react-router-dom'
const Sale2 = () => {
  return (
    <>
<div className="sale2-container">
     <div class="sale2">

            <div class="content2">
                <div class="sl2-cnt1">Black Friday Exclusive</div>
                <div class="sl2-cnt2">SAVE BIG:<span>UP TO 75% OFF </span>ON HEADPHONES</div>
                <div class="sl2-cnt3">You can trust us to bring you the latest technology at 
                    unbeatable prices. Don’t miss this limited-time opportunity to upgrade your audio game.</div>

                       <div class="sale2-btn">
                <button><Link to="/shop">SHOP NOW</Link></button>
            </div>
            </div>
         

            <div class="sale2-images">
                <img src="/images/home/combo-image.png" alt="pink headset" class="img1"/>
                {/* <img src="/images/home/p1.jpg" alt="white headset" class="img2"/> */}
            </div>

        </div>
</div>
    </>
  )
}

export default Sale2