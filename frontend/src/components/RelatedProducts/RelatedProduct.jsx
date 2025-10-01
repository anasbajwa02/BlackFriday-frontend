import React, { useContext } from 'react'
import "./RelatedProduct.css"
import { ProductContext } from '../../Context/Context'
import Item from '../Item/Item'

const RelatedProduct = (props) => {

 const {products} =  useContext(ProductContext)

 const relatedProducts = products.filter((e)=> e.category === props.product.category)
 console.log(relatedProducts)

  return (
    <div className="related-products-conatiner">
    <h2>Related Products</h2>
    <div className='related-products'>
    {relatedProducts.map((pro,i)=>(
       <Item image={pro.image} price={pro.price} discount={pro.discount} name={pro.name} category={pro.category} key={i} id={pro._id}></Item>
    ))}
    </div>
    </div>
  )
}

export default RelatedProduct