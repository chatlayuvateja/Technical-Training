// import { useState } from "react"

// function App() {
//   const [count,setCount]=useState(10)
//   const inc=()=>
//   {
//     setCount(count+1)
//   }
//   const dec=()=>
//   {
//     setCount(count-1)
//   }
//   return ( 
//     <>
//     <h1>hey iam App</h1>
//     <h2>my value is {count}</h2>
//     <button onClick={dec}>Click me </button>
//     </>
//   )
// }

// function App()
// {
//   const [name,setName]=useState("")
//   const change=(e)=>
//   {
//     setName(e.target.value)
//   }
//   return (
//     <>
//     <h1>hey im App</h1>
//     <h2>my Name is {name}</h2>
//     <input onChange={change} placeholder="hey enter your name"/>
//     </>
//   )
// }



// import { useState } from "react";

// function App() {
//   const [data, setData] = useState({
//     username: "",
//     email: "",
//     password: "",
//   });

//   const change = (e) => {
//     setData({
//       ...data,[e.target.name]: e.target.value,
//     });
//   };

//   return (
//     <>
//       <h3>Hey I am App</h3>

//       <h4>My name is {data.username}</h4>
//       <h4>My email is {data.email}</h4>
//       <h4>My password is {data.password}</h4>

//       <input type="text" name="username" value={data.username} onChange={change} ="Enter your name"
//       />

//       <input type="email" name="email" value={data.email} ={change} ="Enter your email"
//       />

//       <input type="password" name="password" alue={data.password} nChange={change} placeholder="Enter your password"
//       />
//     </>
//   );
// }

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home"
import Register from "./Register"
import Login from "./login"
import UserDashboard from "./UserDashboard"
import Update from "./Update"
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/reg" element={<Register/>}/>
      <Route path="/log" element={<Login/>}/>
      <Route path="/dboard" element={<UserDashboard/>}/>
      <Route path="/update" element={<Update/>}/>
    </Routes>
    </BrowserRouter>
  )
}
export default App;
