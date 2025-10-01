import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const ItemsContext = createContext();

export const ItemProvider = (props) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [msg,setMsg] = useState("")

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/");
        setProducts(res.data.updatedProducts || []);
      } catch (err) {
        setError("Failed to load products: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  const handelDelete = async (id)=>{
    try {
      const res =  await axios.delete("http://localhost:5000/owner/deleteproduct",{
            data:{id},
            withCredentials:true
        })
        setProducts(products.filter((p)=> p._id !== id))

        setMsg(res.data.msg)

        setTimeout(()=>{
          setMsg("")
          
        },2000)

     
    } catch (error) {
          console.log(error)
    }
  }
// console.log(handelDelete)
  return (
    <ItemsContext.Provider value={{ products, loading, error, handelDelete ,msg}}>
      {props.children}
    </ItemsContext.Provider>
  );
};
