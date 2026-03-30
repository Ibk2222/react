import axios from 'axios'
import React, { useState } from 'react'


const UploadFile = () => {
  let url ="http://localhost:5000/user/upload"
  const [file, setfile] = useState('')
  const [display, setdisplay]= useState("")
  const changeFile =(e)=>{
    console.log(e.target.files[0])
    let image= e.target.files[0]
    let reader= new FileReader()
    reader.readAsDataURL(image)
    reader.onload=()=>{
      console.log(reader.result)
      setfile(reader.result)
    }
     // let song = new Audio("skelewu.mp3")
        // song.play()
  }
  const handleUpload= ()=>{
axios.post(url, {file})
.then((response)=>{
  setdisplay(response.data.imageUrl)
})
.catch((error)=>{
  console.log(error)
})
  }
  return (
    <div>
      <img src={display} alt="" />
      <h1>UploadFile</h1>
      <input type="file" onChange={(e)=>changeFile(e)}/>
      <button onClick={handleUpload} className='btn btn-info'>Submit</button>
    </div>
  )
}

export default UploadFile