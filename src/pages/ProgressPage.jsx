import CircularPercentage from "../components/CircularPercentage"
import HorizontalPercentage from "../components/HorizontalPercentage"
import LinearPercentage from "../components/LinearPercentage"
import "../style/ProgressPage.css"
import { useEffect, useState } from "react";
import axios from "axios";


function ProgressPage(){

    const [workoutData,setWorkoutData] = useState([])

    useEffect(() =>{

const token = localStorage.getItem("authToken");
    axios
    axios.get(`${import.meta.env.VITE_API_URL}/api/workouts/all`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
})
    
    .then((response) =>{
     setWorkoutData(response.data)

      return setWorkoutData

    })
    .catch((error)=>{
        console.log(error)
    })

},[]);

    const spots = [
  { name: "Left Corner", percentage: 60 },
  { name: "Left Wing", percentage: 50 },
  { name: "Front", percentage: 70 },
  { name: "Right Wing", percentage: 55 },
  { name: "Right Corner", percentage: 65 }
];

const sessions = [...workoutData]
  .filter((workout) => workout.createdAt)
  .sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
  )
  .slice(-5)
  .map((workout) => ({
    date: new Date(workout.createdAt).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
    }),
    percentage: Number(workout.shoutsCount) > 0
      ? Math.round(
          (Number(workout.madeShots) / Number(workout.shoutsCount)) * 100
        )
      : 0,
  }));


    return(
        <div >
            <header className="page-heading">
                <p>Training overview</p>
                <h1>Your progress</h1>
            </header>
            
<CircularPercentage percentage={60} />
<HorizontalPercentage data= {spots} />
<LinearPercentage data={sessions}/>
        </div>
    )
}
export default ProgressPage