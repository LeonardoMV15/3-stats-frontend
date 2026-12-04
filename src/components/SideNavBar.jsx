
import { Link } from "react-router-dom";
import "../style/SideNavBar.css";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth.context";

function SideNavBar() {
  const { isLoggedIn, logOutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logOutUser();
    navigate("/login", { replace: true });
  };

    return(
        <aside className="side-nav">
            <Link className="side-nav__brand" >5v5</Link>
            <nav className="side-nav__links" aria-label="Main navigation">
                <Link to="/progress">Progress Panel</Link>
                <Link to="/leaderboard">Leaderboard</Link>
                <Link to="/workoutsessions">Workouts</Link>
                <Link to="/social-media">Posts</Link>
            </nav>
            <div className="side-nav__profile">
                <Link to="/profile">Profile</Link>
                   {isLoggedIn && (
        <button type="button" onClick={handleLogout}>
          Logout
        </button>
      )}
            </div>
        </aside>
        
    )
}

export default SideNavBar