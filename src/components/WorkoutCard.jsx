
import "../style/WorkoutCard.css";

function WorkoutCard({ workout }){


    return(
        <article className="workout-card">
            <h2 className="workout-card__title">{workout.title}</h2>
            <p className="workout-card__description">{workout.description}</p>
            <p className="workout-card__duration">
                <span>Duration</span>
                <strong>{workout.duration}</strong>
            </p>
        </article>
    )
}

export default WorkoutCard