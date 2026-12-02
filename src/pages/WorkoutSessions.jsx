
import WorkoutCard from "../components/WorkoutCard"
import axios from "axios";
import { useEffect, useState } from "react";
import "../style/WorkoutSessions.css"





function WorkoutSessions (){

      const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [totalShots, setTotalShots] = useState(Number(""));
  const [madeShots, setMadeShots] = useState("");



  //para que se guarden los cambios dentro del input
  const handleTitle = (e) => setTitle(e.target.value);
  const handleDescription = (e) => setDescription(e.target.value);
  const handleDuration = (e) => setDuration(e.target.value);
  const handleTotalShots = (e) => setTotalShots(e.target.value);
  const handleMadeShots = (e) => setMadeShots(e.target.value);

    const [workoutData,setWorkoutData] = useState([])


useEffect(() =>{

const token = localStorage.getItem("authToken");

    axios
   .get(`${import.meta.env.VITE_API_URL}/api/workouts/all`, {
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

const handleSubmit = async (e) => {
  e.preventDefault();

  const newWorkout = {
    title,
    description,
    duration: Number(duration),
    shoutsCount: Number(totalShots),
    madeShots: Number(madeShots),
  };
  const token = localStorage.getItem("authToken");

if (!token) {
  console.error("No hay una sesión activa: falta el token.");
  return;
}

  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/workouts/post`,
      newWorkout,
      {
         headers: {
      Authorization: `Bearer ${token}`,
    },
      }
    );

    // Asume que el backend devuelve el workout creado en response.data
    setWorkoutData((previous) => [...previous, response.data]);

    setTitle("");
    setDescription("");
    setDuration("");
    setTotalShots("");
    setMadeShots("");
  } catch (error) {
    console.error("No se pudo guardar el workout:", error.response?.data ?? error.message);
  }
};


    return(
         <div className="workouts-page">
            <header className="page-heading">
              <p>Training log</p>
              <h1>Your workout space</h1>
              <span>Keep track of your sessions and shooting practice.</span>
            </header>

            <form className="workouts-form" onSubmit={handleSubmit}>
              <h2>Add a workout</h2>
              <label htmlFor="workout-title">Title</label>
              <input id="workout-title" value={title} onChange={handleTitle} required />

              <label htmlFor="workout-description">Description</label>
              <input id="workout-description" value={description} onChange={handleDescription} required />

              <label htmlFor="workout-duration">Duration</label>
              <input id="workout-duration" type="number" value={duration} onChange={handleDuration} required />

              <label htmlFor="workout-total-shots">Total shots</label>
              <input id="workout-total-shots" type="number" value={totalShots} onChange={handleTotalShots} required />

              <label htmlFor="workout-made-shots">Made shots</label>
              <input id="workout-made-shots" type="number" value={madeShots} onChange={handleMadeShots} required />

              <button type="submit">Add workout</button>
            </form>

            <section className="workouts-list" aria-label="Workout sessions">
              {workoutData && workoutData.map((workout,index)=>(
                <WorkoutCard workout={workout} index={index} key={workout.id}/>
              ))}
            </section>
        </div>
    )
}

export default WorkoutSessions