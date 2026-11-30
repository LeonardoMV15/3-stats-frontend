
import { Link } from "react-router-dom";


function navBar (){
   return(
    <nav>
        <h1>5v5</h1>
        <Link to="/login">
        <button>Log In</button>
        </Link>

        <Link to="/signup">
        <button>Sign up</button>
        </Link>

    </nav>
   )
}

export default navBar