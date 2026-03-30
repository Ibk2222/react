import React, { useState } from 'react';
import { useFormik } from "formik"
import * as Yup from "yup"
import axios from "axios"

function Signup() {
 const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
  },
  validationSchema: Yup.object({
    fullName: Yup.string().required("Full name is required").min(3, "Full name must be at least 3 characters"),
    email: Yup.string().required("Email is required").email("Invalid email format").matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Invalid email format"),
    password: Yup.string().required("Password is required").min(6, "Password must be at least 6 characters"), 
    confirmPassword: Yup.string().required("Confirm password is required").min(6, "Password must be at least 6 characters").oneOf([Yup.ref("password"), null], "Passwords must match")
  }),
  onSubmit: (values) => {
    axios.post("https://jsonplaceholder.typicode.com/users", values)
      .then((response) => {
        alert("User registered successfully!")
      })
      .catch((error) => {
        console.log("There was an error", error.message)
        alert("Registration failed. Please try again.")
      })
  },
 });

  return (
    <>
      <div className="signup-container">
        <div className="signup-header">
          <h2>Create Account</h2>
          <p>Join us today and get started</p>
        </div>
        
        <div className="signup-body">
          <form onSubmit={formik.handleSubmit}>
            <div className="mb-3">
              <label htmlFor="fullName" className="form-label">Full Name</label>
              <div className="input-group">
                <input 
                  type="text" 
                  className={`form-control ${formik.touched.fullName ? (formik.errors.fullName ? 'is-invalid' : 'is-valid') : ''}`} 
                  id="fullName" 
                  placeholder="Enter your full name" 
                  value={formik.values.fullName}
                  onChange={formik.handleChange}
                  required 
                />
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <div className="input-group">
                <input 
                  type="email" 
                  className={`form-control ${formik.touched.email ? (formik.errors.email ? 'is-invalid' : 'is-valid') : ''}`} 
                  id="email" 
                  placeholder="your.email@example.com" 
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  required 
                />
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="password-wrapper">
                <div className="input-group">
                  <input 
                    type="password"
                    className={`form-control ${formik.touched.password ? (formik.errors.password ? 'is-invalid' : 'is-valid') : ''}`}  
                    id="password" 
                    placeholder="Enter your password" 
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    required 
                  />
                    <div className="text-danger">{formik.touched.password && formik.errors.password ? formik.errors.password : ""}</div>
                </div>
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
              <div className="password-wrapper">
                <div className="input-group">
                  <input 
                    type="password" 
                    className={`form-control ${formik.touched.confirmPassword ? (formik.errors.confirmPassword ? 'is-invalid' : 'is-valid') : ''}`} 
                    id="confirmPassword" 
                    placeholder="Confirm your password" 
                    value={formik.values.confirmPassword}
                    onChange={formik.handleChange}
                    required 
                  />
                    <div className="text-danger">{formik.touched.confirmPassword && formik.errors.confirmPassword ? formik.errors.confirmPassword : ""}</div>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-signup">Sign Up</button>

            <div className="divider">
              <span>OR</span>
            </div>

            <button type="button" className="social-btn">
              <i className="fab fa-google" style={{ color: '#DB4437' }}></i>
              Continue with Google
            </button>

            <button type="button" className="social-btn">
              <i className="fab fa-facebook-f" style={{ color: '#4267B2' }}></i>
              Continue with Facebook
            </button>

            <div className="login-link">
              Already have an account? <a href="#">Log In</a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Signup;