import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
function Update()
{
    const navigate=useNavigate()
    const [data,setData]=useState(
        {
            username:localStorage.getItem("uname"),
            password:"",
            npassword:""
        }
    )
    const change=(e)=>
    {
        setData({...data,[e.target.name]:e.target.value})
    }
    const update=async()=>
    {
        const res=await axios.post("/update",data)
        alert(res.data)
        navigate("/dboard")
    }
    return (
        <>
        <h3>hey i am Update Page</h3>
        <input name="password" value={data.password} onChange={change} placeholder="Enter the current Password" /><br></br>
        <input name="npassword" value={data.npassword} onChange={change} placeholder="Enter the new Password" /><br></br>
        <button onClick={update}>update</button>
        </>
    )
}
export default Update
