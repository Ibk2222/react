import React from 'react'
import style from "./Navbar.module.css"
import {Link} from "react-router-dom"
const Navbar = () =>{
  return (
    <div className={style.navbar}>
      <div>
      <h1 className={`${style.text} fs-4 text-success list-unstyled`}>Navbar</h1>
</div>
      <ul className={`${style.list} fs-6 gap-5 d-flex `}>
        <Link to ="/"><li>Home</li></Link>
        <Link to ="/service"><li>Services</li></Link>
         <Link to ="/contact"><li>Contact</li></Link>
        <Link to ="/about"><li>About</li></Link>
        <Link to ="/useeffect"><li>Faq</li></Link>
      </ul>

      <div>
          <button className='btn btn-success'>Sign In</button>
      </div>
    </div>
  );
  
};
export default Navbar;