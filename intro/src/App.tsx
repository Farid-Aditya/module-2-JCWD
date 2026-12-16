import {Link } from "react-router";
function HomePage() {
  return(
    <>
    <h1>HOME PAGE</h1>
    <Link to= "/profile"> Profile</Link>
    <Link to= "/register" > Register</Link>
   </>
    
  )
}
export default HomePage
