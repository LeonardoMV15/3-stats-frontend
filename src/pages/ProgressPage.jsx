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
const spotFields = [
  { name: "Left Corner", totalKey: "leftCornerTotal", madeKey: "leftCornerMade" },
  { name: "Left Wing", totalKey: "leftWingTotal", madeKey: "leftWingMade" },
  { name: "Front", totalKey: "frontTotal", madeKey: "frontMade" },
  { name: "Right Wing", totalKey: "rightWingTotal", madeKey: "rightWingMade" },
  { name: "Right Corner", totalKey: "rightCornerTotal", madeKey: "rightCornerMade" },
];

const spots = spotFields.map(({ name, totalKey, madeKey }) => {
  const totals = workoutData.reduce(
    (result, workout) => ({
      attempted: result.attempted + (Number(workout[totalKey]) || 0),
      made: result.made + (Number(workout[madeKey]) || 0),
    }),
    { attempted: 0, made: 0 }
  );

  return {
    name,
    percentage:
      totals.attempted > 0
        ? Math.round((totals.made / totals.attempted) * 100)
        : 0,
  };
});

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
            
<HorizontalPercentage data= {spots} />
<LinearPercentage data={sessions}/>
        </div>
    )
}
export default ProgressPage