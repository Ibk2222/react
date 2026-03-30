import {useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Fakedetails(){
    const [theFakeProducts, settheFakeProducts]= useState({})
  const {id}= useParams()
console.log(id)

 useEffect(()=>{
  axios.get(`https://dummyjson.com/products/${id}`).then((data)=>settheFakeProducts(data.data))
  .then((data)=>console.log(data.data))
},[])

  
    return(
        <>
            <p>Product ID: {id}</p>
            <div className="d-flex gap-3">
            <div>
            <img src={theFakeProducts.images} alt="" width={70} height={70}/>
            </div>
            <div>
            <p>{theFakeProducts.brand}</p>
             <p>{theFakeProducts.category}</p>
              <p>{theFakeProducts.description}</p>
              </div>
              </div>
  

</>
    
    )}
export default Fakedetails;