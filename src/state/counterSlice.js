import { createSlice } from "@reduxjs/toolkit";

export  const counterSlice = createSlice({
  name: "counter",
  initialState: {   
    count:5,
    allStudents:['olanrewaju', 'daniel', 'seun', 'micheal']
  },
  reducers:{
    increment: ()=>{
      console.log(state)
      state.count++
    },
    decrement:()=>{
      console.log(state.count)
      state.count--
    },
    increaseByValue:(state, actions)=>{
      state.count +=actions.payload
    }
  }
});
 export const {increment, decrement, increaseByValue}= counterSlice.actions
  export default counterSlice.reducer