import { useEffect, useState } from "react"

const Useeffect=()=>{
  const [number, setnumber]=  useState(0)
  const [myName, setmyName]= useState("Seun")

useEffect(()=>{
  console.log("component Mounted");

  return()=>{
    console.log("Component Unmounted")
  }
},);

const handleClick=()=>{
setnumber(number+1)
}

const handleName=()=>{
  setmyName("Daniel")
}
  return(
    <div>
      <h1>Effect page</h1>
      <h1>My number {number}</h1>
      <button onClick={handleClick}>My Number</button>
      <h1>My name: {myName}</h1>
       <button onClick={handleName}>My name</button>
    </div>
  )
}
export default Useeffect;