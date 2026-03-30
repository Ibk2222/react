// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
//JSX - javascript + XML (which is a function that returns both javascript and html in a component then export by default)



import React from 'react'
import {Navigate, Route,Routes} from 'react-router-dom'
import Homepage from './pages/Homepage'
import AboutUs from './pages/AboutUs'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Contact from './pages/ContactUs'
import Nofound from './pages/Nofound'  
import User from './components/User'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Profile from './components/Profile'
import Settings from './components/Settings'
import Useeffect from './components/Useeffect'
import Product from './pages/Product'
import Details from './pages/Details'
import Loader from './pages/Loader'
import Fakeproduct from './pages/Fakeproduct'
import Fakedetails from './pages/Fakedetails'
import Signup from './pages/Signup'
import Input from './components/Input'
import Assign from './pages/Assign'
import Signups from './pages/Signups'
import Signin from './pages/Signin'
import UserDashboard from './pages/UserDashboard'
import UploadFile from './pages/UploadFile'
import Allusers from './pages/Allusers'
const App=()=>{
  let token=localStorage.token
  return(
  <>
  <Navbar/>
  <Routes>
    <Route path="/" element={<Homepage />} />
    <Route path="/about" element={<AboutUs />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="assign" element={<Assign />} />
       <Route path="input" element={<Input/>} />
     <Route path="/signup" element={<Signup />} />
     <Route path="/allusers" element={<Allusers />} />
      <Route path="/:name" element={<User />} />
        <Route path="product" element={<Product />} />
       <Route path="/register" element={<Register />} />
       <Route path="/user-dashboard" element={token ? <UserDashboard /> : <Navigate to="/signin" />} />
       <Route path="/signin" element={<Signin />} />
        <Route path="/file" element={<UploadFile />} />
       <Route path="/details/:id" element={<Details />} />
           <Route path="/fakedetails/:id" element={<Fakedetails />} />
       <Route path="/loader" element={<Loader />} />
       <Route path="signups" element={<Signups />}/>
        <Route path="/fakeproduct" element={<Fakeproduct />} />
    <Route path="/about-us" element={<Navigate to="/about"/>} />
    
     <Route path="/dashboard" element={<Dashboard />}>
      <Route path="profile" element={<Profile />}/>
      <Route path="settings" element={<Settings />}/> 
      </Route>

    <Route path="useeffect" element={<Useeffect />}/>
    /* WildCard  Route */
    { <Route path='*' element ={<Nofound/>}></Route> }
   
    </Routes>
    <Footer/>
  </>
  )
}
export default App;