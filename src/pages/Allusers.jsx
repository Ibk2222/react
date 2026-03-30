import axios from 'axios'
import React, { useEffect, useState } from 'react'


const Allusers = () => {
const [allusers , setallusers] = useState([])

useEffect(()=>{
     axios.get('http://localhost:5000/user/all-users')
     .then((response)=>{
        console.log(response)
      if (response.data.users){
       setallusers(response.data.users)
      }
      else{
        console.log("No users found")
        // setmessage(response.data.message)
      }
    })
    .catch((error)=>{
      console.log(error)
    })
  
    },[])



  return (
    <div>
      <h1>Allusers</h1>
      
      {allusers.map((allusers, index) => (
        <table>
          <thead>
            <tr>
              <td>S/N</td>
               <td>Firstname</td>
               <td>Lastname</td>
               <td>Email</td>
            </tr>
          </thead>
        <tbody key={allusers.id}>
          <tr>
            <td>{index+1}</td>
          <td>{allusers.firstname}</td>
          <td>{allusers.lastname}</td>
          <td>{allusers.email}</td>
        
        </tr>
        </tbody>
        </table>
      ))}
  </div>
)}

export default Allusers