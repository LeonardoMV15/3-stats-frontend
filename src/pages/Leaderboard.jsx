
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


    return(
        <div className="leaderboard-page">
            <header className="page-heading">
                <p>Community</p>
                <h1>Leaderboard</h1>
                <span>Top players in the training community.</span>
            </header>
            <ol className="leaderboard-list">
                {leaderList && leaderList.map((leader,index)=>(
                    <LeaderBoardCard user={leader} index={index} key={leader.id}/>
                ))}
            </ol>
        </div>
    )
}

export default LeaderBoard