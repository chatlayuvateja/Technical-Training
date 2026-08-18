import { Link } from "react-router-dom"

function UserDashboard() {
    return(
        <>
        <h1>hey {localStorage.getItem("uname")}</h1>
        <Link to="/update">Update Password</Link>
        </>
    )
}
export default UserDashboard
