import React from 'react'
import "./AddItems.css"
import { useState } from 'react'

import axios from "axios"
const AddItems = () => {
 const [product ,setProduct] = useState({
  name:"",
  price:"",
  discount:"",
  category:"",
  description:"",
 })
   
    const [image,setImage] = useState(null)
    const [message,setMessage] = useState("")

    const handelChange = (e)=>{
      setProduct({...product,[e.target.name]:e.target.value})

    }
    const handelImageChange = (e)=>{
      setImage(e.target.files[0])
    }


    const handelSubmit = async (e)=>{
      e.preventDefault();
      const formData = new FormData()
      formData.append("name",product.name)
      formData.append("price", product.price);
    formData.append("discount", product.discount);
    formData.append("category", product.category);
    formData.append("description", product.description);
    formData.append("image", image);


    try {
      
      const res = await axios.post(
        "http://localhost:5000/products/create",
        formData,
        {
          withCredentials:true,
          headers:{
             "Content-Type": "multipart/form-data",
          }
        }
      )
      setMessage(res.data.msg)
       setProduct({
      name: "",
      price: "",
      discount: "",
      category: "",
      description: "",
    });
    setImage(null);
     setTimeout(()=>{
      setMessage(" ")

      },
       2000
     )

      console.log("Product Created",res.data.product)
    } catch (error) {
      setMessage("Error creating products",error)
    }

    }
  return (
   <div className="additem-container">
      {message && <p>{message}</p>}
    <h4>+ Add a new item</h4>
    <form action="" onSubmit={handelSubmit}>
        <input type="file"  required name='image' onChange={handelImageChange}/>
        <input type="text " placeholder=' Enter Product Name' required name='name' onChange={handelChange}/>
        <div className="pricing">
        <input type="number" placeholder='Enter Price' required  name='price' onChange={handelChange}/>
        <input type="number" placeholder='Enter Price After Discount' name='discount' className='discount' onChange={handelChange}/>
        </div>
        <input type="text" placeholder='Enter Product Category' name='category'onChange={handelChange}/>
        <textarea name="description" placeholder='Enter Product Description' id="" onChange={handelChange}></textarea>

        <input type="submit" value="Add Product" />

    </form>
   </div>
  )
}

export default AddItems