import { Link } from "react-router-dom"
function Home()
{
    return(
        <>
        <h2>You are at Home</h2>
        <Link to="/log">Click to Login</Link>
        <Link to="/reg">Click to Register</Link>
        </>
    )
}
export default Home