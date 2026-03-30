import axios from 'axios'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const UserDashboard = () => {
useEffect(()=>{
  getdashboard()
}   
,[])
 let navigate = useNavigate()
  let url="http://localhost:5000/user/getdashboard"
  let token=localStorage.token
const getdashboard=()=>{
  axios.get(url, {
    headers:{
      'Authorization': `Bearer ${token}`,
      "Content-Type": "application/json",
      "Accept": "application/json"
    }
  })
  .then ((response)=>{
    if(!response.data.status){
      navigate("/signin")
    }
  })
  .catch((error)=>{
    console.log(error)
  })
}
  return (
    <div>
 <h1>I am the dashboard</h1>
      </div>
  )
}

export default UserDashboard