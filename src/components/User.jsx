import React from "react"
import {useParams } from "react-router-dom"
import {user} from '../utils/user.js'
const User = ()=>{
const {name}= useParams()

// const users = user.find(u=>u.id=== Number(id) )
const users = user.find(u=>u.name.toLowerCase()=== name.toLowerCase())

if(!users){
  return <h1>User not Found</h1>
}
  return(
    <div>
      <h1>User Name: {users.name}</h1>
      <p>User Email: {users.email}</p>
    </div>
  );
}
export default User