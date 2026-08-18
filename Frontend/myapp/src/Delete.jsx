import axios from "axios"
import { useState } from "react"

function Delete(){
    const [data,setData]=useState(
        {
            username:localStorage.getItem("uname"),
            password:localStorage.getItem("upsw")
        }
    )
    const submit =()=>
    {
        const res=axios.post("http://localhost:8080/delete",data)
    }
    return(
        <>
        <h2>Delete your Account</h2>
        <button onClick={submit}>Delete</button>
        </>
    )
}
export default Delete