// rafce-react arrow function export component

import React, {Component} from 'react';
import Image1 from "../assets/blackwoman.jpg"

const Main = () => {
// let arrayofFood=['Rice','Beans','Yam','Garri','Semolina'];
let listofStudents=[{firstname: 'Ibukun', lastname: 'Odebiyi', age:25, id:1, Image:Image1 },
  {firstname: 'Moses', lastname: 'Ajibola', age:20, id:2, Image:Image1 },
  {firstname: 'Michael', lastname: 'Bolajoko', age:46, id:3, Image:Image1 },
  {firstname: 'David', lastname: 'Abimbade', age:22, id:4, Image:Image1 },
  {firstname: 'Tomiwa', lastname: 'Dawodu', age:35, id:5, Image:Image1 },
  
]
  return (
    <div className='container mt-3'>
      {/* <h1 className='text-sucess my-3 text-center display-1'>Iteration Using Map</h1> */}
      {/* {
        arrayofFood.map((food, index)=>(
          <ul key={index}>
          <li>{food}</li>
          </ul>
        ))
      } */}
      <table className='table table-bordered'>
        <tr>
          <th>S/n</th>
            <th>Image</th>
            <th>Firstname</th>
            <th>Lastname</th>
            <th>Age</th>
        </tr>
    
      {
        listofStudents.map((student)=>(
          <tr key={student.id}>
          <td>{student.id}</td>
          <td><img src={student.Image} alt="" width={50}/></td>
          <td>{student.firstname}</td>
          <td>{student.lastname}</td>
           <td>{student.age}</td>
        
          </tr>))
      }
      </table>
    </div>
  );
};

export default Main;