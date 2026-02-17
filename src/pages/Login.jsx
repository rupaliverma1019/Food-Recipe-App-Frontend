import React, { useState } from 'react'
import axios from "axios";
const Login = ({setIsOpen}) => {
  const[email,setEmail] = useState("");
  const[password, setPassword] = useState("")
  const[isSignup , setIsSignup] = useState(false)
 async function handleSubmit(e)
 {
    e.preventDefault();
    try {
      let endpoint = (isSignup) ? "signUp" : "login"
    const response = await axios.post(`http://localhost:5000/api/user/${endpoint}` , { email, password })
    console.log(response.data);
    localStorage.setItem("token", response.data.token);
localStorage.setItem("user", JSON.stringify(response.data.user));

console.log(`${email} is logged in `);
setIsOpen(false)
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
    

 }
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
            <label>Email</label>
            <input type='email' className='input' value={email}  required onChange={(e)=>{setEmail(e.target.value)}}></input>
            <label>Password</label>
            <input type='password' className='input' required value={password} onChange={(e)=>{setPassword(e.target.value)}}></input>
            <button type='submit' >{(isSignup)? "Signup" : " Login"}</button>
            
        </form>
        <p onClick={()=>{setIsSignup(prev=>!prev)}}>{(isSignup)? "Already have an account" : "Create an account"}</p>
    </div>
  )
}

export default Login