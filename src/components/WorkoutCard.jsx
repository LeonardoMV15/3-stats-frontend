

function WorkoutCard({workout}){


    return(
        <div>
            <h1>{workout.title}</h1>
            <p>{workout.description}</p>
            <p>{workout.duration}</p>

        </div>
    )
}

export default WorkoutCard