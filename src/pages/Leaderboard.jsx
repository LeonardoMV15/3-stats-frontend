
import LeaderBoardCard from "../components/LeaderboardCard"
import axios from "axios";
import { useEffect, useState } from "react";
import "../style/Leaderboard.css"


function LeaderBoard (){

    

const [leaderList,setLeaderList] = useState([])

useEffect(()=>{

    axios
    .get( `${import.meta.env.VITE_API_URL}/api/workouts/`)

      .then((response) =>{
     setLeaderList(response.data)

      return setLeaderList

    })
    .catch((error)=>{
        console.log(error)
    })


},[]);

const players = Object.values(
  leaderList.reduce((groups, workout) => {
    const user = workout.userId;
    const userId = user?._id ?? user;

    if (!userId) return groups;

    if (!groups[userId]) {
      groups[userId] = {
        userId: user,
        totalMade: 0,
        totalShots: 0,
        totalWorkouts: 0,
      };
    }

    groups[userId].totalMade += Number(workout.madeShots);
    groups[userId].totalShots += Number(workout.shoutsCount);
    groups[userId].totalWorkouts += 1;

    return groups;
  }, {})
).map((player) => ({
  ...player,
  percentage: player.totalShots
    ? Math.round((player.totalMade / player.totalShots) * 100)
    : 0,
}))
.sort((a, b) => b.percentage - a.percentage);


    return(
        <div className="leaderboard-page">
            <header className="page-heading">
                <p>Community</p>
                <h1>Leaderboard</h1>
                <span>Top players in the training community.</span>
            </header>
            <ol className="leaderboard-list">
                {players.map((player,index)=>(
                    <LeaderBoardCard
                      user={player}
                      index={index}
                      key={player.userId?._id ?? player.userId}
                    />
                ))}
            </ol>
        </div>
    )
}

export default LeaderBoard