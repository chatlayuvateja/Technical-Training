import { useState } from "react"
import axios from "axios"
function Register()
{
  const [data,setData]=useState(
    {
      username:"",
      email:"",
      password:""
    }
  )
  const change=(e)=>
  {
    setData({...data,[e.target.name]:e.target.value})
  }
  const regSubmit=async()=>
  {
    const res=await axios.post("/register",data)
    alert(res.data)
  }
  return(
    <>
    <h3>hey I am register</h3>
    <h4>my name is {data.username}</h4>
    <h4>my email is {data.email}</h4>
    <h4>my password is {data.password}</h4>
    <input onChange={change} name="username" placeholder="hey enter your name"/><br></br>
    <input onChange={change} name="email" placeholder="hey enter your email"/><br></br>
    <input onChange={change} name="password" placeholder="hey enter your password"/>
    <button onClick={regSubmit}>register</button>
   </>
  )
}
export default Register
