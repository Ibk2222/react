import React, { useRef } from 'react'

function Input() {
  const ref = useRef(0)
  console.log(ref)

  const inputRef = useRef()
  const focusinput = ()=>{
    inputRef.current.focus()
  }
  const clearinput =()=>{
    inputRef.current.value=""
  }
  return (
    <div>
      <input ref={inputRef} type="text"  />
      <button onClick={focusinput}>Focus on input</button>
      <button onClick={clearinput}> Clear</button>
      
    </div>
  )
}

export default Input