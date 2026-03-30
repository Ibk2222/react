import {useNavigate} from "react-router-dom"
import { useFormik } from "formik"
import * as Yup from "yup"
import axios from "axios"


const Register=()=>{
  let navigate = useNavigate()
    const formik = useFormik({
      initialValues:{
        firstName:"",
        lastName:"",
        email:"",
        age:"",
        password:"",
        confirmPassword:""
      },
       onSubmit:(values)=>{ 
        console.log("Submitted values:", values)
        axios.post("https://route-movies-api.vercel.app/signup", values)
        .then((response)=>{
          alert("User registered successfully!")
          navigate("/login")
       })
       .catch((error)=>{
        console.log("There was an error", error.message)
        alert("Registration failed. Please try again.")
       })
      },      
      validationSchema:Yup.object({
        firstName:Yup.string().required("First name is required").min(3, "First name must be at least 3 characters"),
        lastName:Yup.string().required("Last name is required").min(3, "Last name must be at least 3 characters"),
        email:Yup.string().required("Email is required").email("Invalid email format").matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Invalid email format"),
        age:Yup.number().required("Age is required").min(18, "You must be at least 18 years old").max(100, "Age must be less than or equal to 100"),  
        password:Yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
        confirmPassword:Yup.string().required("Confirm password is required").oneOf([Yup.ref("password"), null], "Passwords must match")
      }),
  })
  return(
    <>
    <div className="container my-5">
     <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow">
          <div className="card-body p-4">
            <h2 className="card-title mb-4">Register</h2>
            <form  action=""  onSubmit={formik.handleSubmit}>
              <div className="mb-3">
                <label htmlFor="firstName" className="form-label">First Name</label>
                <input type="text" className={`${formik.touched.firstName && formik.errors.firstName ? "border border-danger" : "form-control"}`} id="firstName" name="firstName" onChange={formik.handleChange} value={formik.values.firstName} placeholder="Enter first name"/>
                <div className="text-danger">{formik.touched.firstName && formik.errors.firstName ? formik.errors.firstName : ""}</div>
              </div>
              <div className="mb-3">
                <label htmlFor="lastName" className="form-label">Last Name</label>
                <input type="text" className={`${formik.touched.lastName && formik.errors.lastName ? "border border-danger" : "form-control"}`} id="lastName" name="lastName" onChange={formik.handleChange} value={formik.values.lastName} placeholder="Enter last name"/>
                <div className="text-danger">{formik.touched.lastName && formik.errors.lastName ? formik.errors.lastName : ""}</div>
              </div>
              <div className="mb-3">
                <label htmlFor="age" className="form-label">Age</label>
                <input type="number" className={`${formik.touched.age && formik.errors.age ? "border border-danger" : "form-control"}`} id="age" name="age" onChange={formik.handleChange} value={formik.values.age} placeholder="Enter age"/>
                <div className="text-danger">{formik.touched.age && formik.errors.age ? formik.errors.age : ""}</div>
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" className={`${formik.touched.email && formik.errors.email ? "border border-danger" : "form-control"}`} id="email" name="email" onChange={formik.handleChange} value={formik.values.email} placeholder="Enter email"/>
                <div className="text-danger">{formik.touched.email && formik.errors.email ? formik.errors.email : ""}</div>
        </div>
        <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input type="password" className={`${formik.touched.password && formik.errors.password ? "border border-danger" : "form-control"}`} id="password" name="password" onChange={formik.handleChange} value={formik.values.password} placeholder="Enter password"/>
                <div className="text-danger">{formik.touched.password && formik.errors.password ? formik.errors.password : ""}</div>
              </div>
              <div className="mb-3">
                <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                <input type="password" className={`${formik.touched.confirmPassword && formik.errors.confirmPassword ? "border border-danger" : "form-control"}`} id="confirmPassword" name="confirmPassword" onChange={formik.handleChange} value={formik.values.confirmPassword} placeholder="Confirm password"/>
                <div className="text-danger">{formik.touched.confirmPassword && formik.errors.confirmPassword ? formik.errors.confirmPassword : ""}</div>
              </div>
<div className="d-grid">
                <button type="submit" className="btn btn-primary">Submit</button>
              </div>
            </form>

</div>
      </div>

     </div>
    </div>
       </div>
   </>
  )
}
export default Register