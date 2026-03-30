import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { increaseByValue, increment } from "../state/counterSlice";




const Homepage = () => {
  const [number, setnumber]= useState(0)
  const count = useSelector(state=> state.counterSlice.count)
  console.log(count)

  let dispatch= useDispatch()
 
    return(
      <div>
        <h1>Homepage is here</h1>
        <h1>Count is {count}</h1>
        <input type="text" placeholder="Enter your number"  onChange={(e)=>setnumber(e.target.value)}/>
        <button onClick={()=>dispatch(increment())}>Increase Count</button>
         <button onClick={()=>dispatch(decrement())}>Decrease Count</button>
          <button onClick={()=>dispatch(incrementByValue(Number(number)))}>Increase By User Number </button>

      </div>
    )
}

export default Homepage;