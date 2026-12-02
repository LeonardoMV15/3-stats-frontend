
import LeaderBoardCard from "../components/LeaderboardCard"
import axios from "axios";
import { useEffect, useState } from "react";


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
        <div>
{leaderList && leaderList.map((leaderList,index)=>(
 <LeaderBoardCard user={leaderList} index={index}  key={leaderList.id}/>
            ))}

            
            
       
        </div>
    )
}

export default LeaderBoard