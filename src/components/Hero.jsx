import React, { useState } from 'react'

const Hero = () =>{
  // useState, Interpolation, Iteraction
  const [myName, setmyName] = useState("Micheal");
  const [number, setnumber] = useState(20);
  
  // let myName = "Micheal";
  // let number = 20;

  const myStyle={
    color:"green",
    fontSize:"25px",
    fontFamily:"cursive",
    border: "2px solid purple",
    textAlign:"center"
  }
  const changeName = ()=>{
    document.getElementById("myInput").value="";
    console.log("Name has changed")
    setmyName("")
    // myName = "Moses"
    console.log(myName)
  }
  const increaseNumber = ()=>{
    console.log("increase number")
    setnumber(number+1)
  //   number++
    console.log(number)
   }
  return (
    <div>
      <h1 style={{color: "red", fontFamily: "cursive", fontSize:"45px"}}>Hello {myName}</h1>
  <h1 style={myStyle}>Age is: {number}</h1> 
  <div className='mx-auto my-4 col-6 rounded-3 border shadow'>
    <input type="text" placeholder="Enter your name" />
    <button onChange ={changeName}> Submit</button>
  </div>
  <button onClick={changeName}>Change Name</button>
  <button className='ms-3' onClick={increaseNumber}>Increase Number</button>
    </div>
  );
 };
 export default Hero