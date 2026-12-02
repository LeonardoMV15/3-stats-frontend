
import WorkoutCard from "../components/WorkoutCard"
import axios from "axios";
import { useEffect, useState } from "react";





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


    axios
    .get(  `${import.meta.env.VITE_API_URL}/api/workouts/`,
    )
    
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
    totalShots: Number(totalShots),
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
         <div>
            <h1>Your workout space</h1>
            <p>ultimo entrenamiento</p>


           <form onSubmit={handleSubmit}>
  <label>title</label>
  <input value={title} onChange={handleTitle} required />

  <label>description</label>
  <input value={description} onChange={handleDescription} required />

  <label>duration</label>
  <input type="number" value={duration} onChange={handleDuration} required />

  <label>totalShots</label>
  <input type="number" value={totalShots} onChange={handleTotalShots} required />

  <label>madeShots</label>
  <input type="number" value={madeShots} onChange={handleMadeShots} required />

  <button type="submit">add</button>
</form>

            {workoutData && workoutData.map((workout,index)=>(
 <WorkoutCard workout={workout} index={index}  key={workout.id}/>
            ))}
           



        </div>
    )
}

export default WorkoutSessions