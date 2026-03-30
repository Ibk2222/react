import axios from "axios";
import {useState, useEffect,  }from "react";
import {Link} from "react-router-dom";
import Loader from "../pages/Loader";

function Product(){

  const [products, setProducts]= useState([])




  // useEffect(()=>{
  //   fetch('https://dummyjson.com/products').then((res)=>res.json()).then((data)=>{
  //      setProducts(data.products);
  //   })

  // },[]);
  useEffect(()=>{
  axios.get('https://dummyjson.com/products').then((data)=>setProducts(data.data.products))
  
});
if (products.length===0){
  return <div><Loader /></div>
}

 return(

  <div>
    <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cumque voluptates eum, nostrum dolorem repellendus vitae iusto distinctio dicta, doloremque quia amet praesentium magni ipsa et consectetur sequi enim quis facere?</h1>


    
    
 {products.map((item)=>
<div key={item.id}>
  <img src={item.images[0]} alt="" width={100}  height={100}/>
<h1>
    {item.id}
</h1>
<h2>{item.title}</h2>
<p>{item.description}</p>
<Link to={`/details/${item.id}`}>See More</Link>
</div>
)}

</div>
 


)                   

}
export default Product;