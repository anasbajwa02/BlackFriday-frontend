import React from 'react'
import Header from '../components/header/Header'
import Sale1 from '../components/sale1/Sale1'
import Sale2 from '../components/sale2/Sale2'
import Sale3 from '../components/Sale3/Sale3'
import Sale4 from '../components/Sale4/Sale4'
import ProductListing from '../components/productListing/ProductListing'
import CoustomerTestimnials from '../components/CoustomerTestimonial/CoustomerTestimnials'
const Home = () => {
  return (
    <>
   <Header 
   slogan="Hurry, Black Friday is Almost Here!"
   title="TIME LEFT UNTIL OUR"
   remains="BIGGEST SALE OF THE YEAR BEGINS"
   ></Header>
   <Sale1></Sale1>
   <Sale2></Sale2>
   <ProductListing></ProductListing>
  <Sale3></Sale3>
  <CoustomerTestimnials></CoustomerTestimnials>
  <Sale4></Sale4>
   </>
  )
}

export default Home