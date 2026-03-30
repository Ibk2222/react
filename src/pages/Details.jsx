import {useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Details(){
    const [theProducts, settheProducts]= useState({})
  const {id}= useParams()
console.log(id)

 useEffect(()=>{
  axios.get(`https://dummyjson.com/products/${id}`).then((data)=>settheProducts(data.data)).then((data)=>console.log(data.data))
},[])

  
    return(
        <>
        
          
            <p>Product ID: {id}</p>
            <img src={theProducts.images} alt="" />
            <p>{theProducts.brand}</p>
             <p>{theProducts.category}</p>
              <p>{theProducts.description}</p>
  

</>
    
    )}
export default Details;