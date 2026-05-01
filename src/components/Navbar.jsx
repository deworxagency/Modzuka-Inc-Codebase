import { Link } from "react-router-dom"
import "../styles/navbar.css"
import logo from "../assets/images/logo.svg"

function Navbar(){

return(

<nav className="navbar">

<div className="logo">
  <Link to="/">
    <img src={logo} alt="Modzuka Law Logo" />
  </Link>
</div>
<ul className="nav-links">

<li>
<Link to="/">Home</Link>
</li>

<li>
<Link to="/services">Practice Areas</Link>
</li>

<li>
<Link to="/contact">Contact</Link>
</li>

</ul>

<Link to="/contact" state={{ scrollTo: "get-in-touch" }}>
<button className="consult-btn">
Consult
</button>
</Link>

</nav>

)

}

export default Navbar