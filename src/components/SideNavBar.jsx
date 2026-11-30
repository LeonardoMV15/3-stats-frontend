
import { Link } from "react-router-dom";

function sideNavBar (){

    return(
        <div>

        <div>
            <h1>5v5</h1>
            <Link to="/">Home</Link>
            <Link to="/progress">Progress Panel</Link>
            <Link to="/leaderboard">LeaderBoard</Link>
            <Link to="/workoutsessions">Workouts</Link>
            <Link to="/soccial-media">Posts</Link>
            

        </div>
        <div><h2>profile</h2></div>
        </div>
        
    )
}

export default sideNavBar