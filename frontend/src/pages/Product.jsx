import React, { useContext } from 'react'
import { ProductContext } from '../Context/Context'
import { useParams } from 'react-router-dom';
import BreadCrum from '../components/BreadCrum/BreadCrum';
import ProductDisplay from '../components/ProductDisplay/ProductDisplay';
import RelatedProduct from '../components/RelatedProducts/RelatedProduct';
import Header from "../components/header/Header"
const Product = () => {
  const {products,error,loading} =  useContext(ProductContext);
  const {productId} = useParams()
  
  const product = products.find((e)=> e._id === productId)

  if(!product){
    return <div> product Not Found...</div>
  }
  
  
  return (
    <>
    <BreadCrum product={product}></BreadCrum>
    <ProductDisplay product ={product}></ProductDisplay>
    <RelatedProduct product={product}></RelatedProduct>
    </>
  )
}

export default Product