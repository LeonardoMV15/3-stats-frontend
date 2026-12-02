
import { Link } from "react-router-dom";
import "../style/NavBar.css";


function NavBar (){
   return(
    <nav className="top-nav">
        <Link className="top-nav__brand" to="/">5v5</Link>
        <div className="top-nav__actions">
            <Link className="top-nav__link" to="/login">Log In</Link>
            <Link className="top-nav__button" to="/signup">Sign up</Link>
        </div>
    </nav>
   )
}

export default NavBar