import React, { useState,useRef } from 'react'

const Assign = () => {
const [texts, settexts] = useState([])
const [input, setinput] = useState('')

const previousNoteRef= useRef("")
const inputRef = useRef()

const handleAdd = ()=>{

previousNoteRef.current=input;
settexts ([...texts, input]);
inputRef.current.focus()
}


  return (
    <div className='container mt-4'>
      <h1>Smart note</h1>
      <input type="text" ref={inputRef} placeholder='Write a note' value={input} onChange={(e)=>setinput(e.target.value)}/>
      <button onClick={handleAdd} >Add</button>
      <h3>Previous note: {previousNoteRef.current}</h3>

          {
            texts.map(text=>(
              <ul key={text.id}>
                <li>{text}</li>
              </ul>
            ))
          }
    </div>
  )
}

export default Assign