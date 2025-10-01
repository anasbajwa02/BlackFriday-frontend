import React, { useContext, useState } from 'react'
import Header from '../components/header/Header'
import { ProductContext } from '../Context/Context'
import Item from '../components/Item/Item'
import "../CSS/Shop.css"
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

const PAGE_SIZE = 8

const Shop = () => {

  const {products, loading, error} = useContext(ProductContext)
  const [currentPage,setCurrentPage] = useState(0)

   

  const totalProducts = products.length
  const noOfPages = Math.ceil(totalProducts/PAGE_SIZE)

  const start = PAGE_SIZE * currentPage
  const end = start + PAGE_SIZE
  
  const handlePageChange = (n)=>{
       setCurrentPage(n)
  }
  
  const goToNext = ()=>{
    setCurrentPage((prev)=> prev + 1)
  }
   const goToBack = ()=>{
    setCurrentPage((prev)=> prev - 1)
  }


  return (
    
    <>
      <Header
    solgan=""
    title="SHOP"
    ></Header>
    
  <div className="shop-container">
    {
       loading && (<div style={{width:"100%",display:"flex",justifyContent:"center",alignItems:"center", fontSize:"20px"}}><h5 style={{color:"red" ,alignItems:"center"}}>Products Loading...</h5></div> 


   ) }
  

    <p className='shop-title'>Showing {start + 1}-{end} of {totalProducts} products</p>
    <div className="products">

{[...products].reverse().slice(start,end).map((pro,i)=>(
  <Item image={pro.image} price={pro.price} discount={pro.discount} name={pro.name} category={pro.category} key={i} id={pro._id}></Item>
))}

</div>
<div className="pagination-btns">
<div className={"left-arrow" + (currentPage === 0 ? "un-aactive" : "")}

onClick={()=>goToBack()}>
<FaArrowLeft 
/>
</div>
{
  ...Array(noOfPages).keys().map((n)=>(
    <span  className={'page-number ' + (n === currentPage ? "shop-active" : "" )}
    onClick={()=>handlePageChange(n)}
    >{n}</span>
  ))
}
<div 
className={"right-arrow " + (currentPage === noOfPages-1 ? "un-aactive" : "" )}

onClick={()=>goToNext()}>
  <FaArrowRight />
</div>
</div>
    </div>
    </>
  )
}

export default Shop