import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
function Login()
{
  const navigate=useNavigate()
  const [data,setData]=useState(
    {
      username:"",
      password:""
    }
  )
  const change=(e)=>
  {
    setData({...data,[e.target.name]:e.target.value})
  }
  const loginSubmit=async()=>
  {
    try
    {
      const res=await axios.post("/login",data)
      localStorage.setItem("uname",data.username)
      localStorage.setItem("upsw",data.password)
      alert(res.data)
      navigate("/dboard")
    }
    catch(err)
    {
      alert(err.response.data)
    }
  }
  return(
    <>
    <h3>hey I am login</h3>
    <h4>my name is {data.username}</h4>
    <h4>my password is {data.password}</h4>
    <input onChange={change} name="username" placeholder="hey enter your name"/><br></br>
    <input onChange={change} name="password" placeholder="hey enter your password"/>
    <button onClick={loginSubmit}>login</button>
   </>
  )
}
export default Login
