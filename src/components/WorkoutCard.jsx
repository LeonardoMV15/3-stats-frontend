
import { useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import "../style/WorkoutCard.css";

const spotStats = [
    { name: "Left Corner", total: "leftCornerTotal", made: "leftCornerMade" },
    { name: "Left Wing", total: "leftWingTotal", made: "leftWingMade" },
    { name: "Front", total: "frontTotal", made: "frontMade" },
    { name: "Right Wing", total: "rightWingTotal", made: "rightWingMade" },
    { name: "Right Corner", total: "rightCornerTotal", made: "rightCornerMade" },
];

function WorkoutCard({ workout, onDeleted, onUpdated }) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [title, setTitle] = useState(workout.title ?? "");
    const [description, setDescription] = useState(workout.description ?? "");
    const [deleteError, setDeleteError] = useState("");
    const [editError, setEditError] = useState("");
    const workoutId = workout._id ?? workout.id;

    const handleDelete = async () => {
        if (!workoutId || isDeleting) return;

        const token = localStorage.getItem("authToken");
        if (!token) {
            setDeleteError("You must be logged in to delete this workout.");
            return;
        }

        setIsDeleting(true);
        setDeleteError("");

        try {
            await axios.delete(
                `${import.meta.env.VITE_API_URL}/api/workouts/${workoutId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            onDeleted(workoutId);
        } catch (error) {
            console.error(
                "Could not delete workout:",
                error.response?.data ?? error.message
            );
            setDeleteError(
                error.response?.data?.message ?? "Could not delete this workout."
            );
        } finally {
            setIsDeleting(false);
        }
    };

    const handleEdit = async (event) => {
        event.preventDefault();
        if (!workoutId || isSaving) return;

        const token = localStorage.getItem("authToken");
        if (!token) {
            setEditError("You must be logged in to edit this workout.");
            return;
        }

        const workoutFields = Object.fromEntries(
            Object.entries(workout).filter(
                ([field]) =>
                    !["_id", "id", "__v", "createdAt", "updatedAt"].includes(field)
            )
        );

        setIsSaving(true);
        setEditError("");

        try {
            const response = await axios.put(
                `${import.meta.env.VITE_API_URL}/api/workouts/${workoutId}`,
                { ...workoutFields, title, description },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            onUpdated(workoutId, {
                ...workoutFields,
                title,
                description,
                ...(response.data ?? {}),
            });
            setIsEditing(false);
        } catch (error) {
            console.error(
                "Could not update workout:",
                error.response?.data ?? error.message
            );
            setEditError(
                error.response?.data?.message ?? "Could not update this workout."
            );
        } finally {
            setIsSaving(false);
        }
    };

    const cancelEdit = () => {
        setTitle(workout.title ?? "");
        setDescription(workout.description ?? "");
        setEditError("");
        setIsEditing(false);
    };

    return (
        <article className="workout-card">
            <button
                className="workout-card__edit"
                type="button"
                onClick={() => {
                    setEditError("");
                    setIsEditing(true);
                }}
                disabled={isDeleting || isSaving || !workoutId}
                aria-label={`Edit ${workout.title}`}
                title="Edit workout"
            >
                <FaEdit aria-hidden="true" />
            </button>
            <button
                className="workout-card__delete"
                type="button"
                onClick={handleDelete}
                disabled={isDeleting || isSaving || !workoutId}
                aria-label={`Delete ${workout.title}`}
                title="Delete workout"
            >
                <FaTrash aria-hidden="true" />
            </button>

            {isEditing ? (
                <form className="workout-card__edit-form" onSubmit={handleEdit}>
                    <label htmlFor={`workout-title-${workoutId}`}>Title</label>
                    <input
                        id={`workout-title-${workoutId}`}
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        required
                    />
                    <label htmlFor={`workout-description-${workoutId}`}>
                        Description
                    </label>
                    <textarea
                        id={`workout-description-${workoutId}`}
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        rows="3"
                    />
                    {editError && (
                        <p className="workout-card__error" role="alert">
                            {editError}
                        </p>
                    )}
                    <div className="workout-card__edit-actions">
                        <button type="submit" disabled={isSaving}>
                            {isSaving ? "Saving..." : "Save"}
                        </button>
                        <button
                            type="button"
                            onClick={cancelEdit}
                            disabled={isSaving}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            ) : (
                <>
                    <h2 className="workout-card__title">{workout.title}</h2>
                    <p className="workout-card__description">
                        {workout.description}
                    </p>
                    <ul className="workout-card__stats" aria-label="Spot statistics">
                        {spotStats.map((spot) => (
                            <li key={spot.name}>
                                <strong>{Number(workout[spot.made]) || 0}/{Number(workout[spot.total]) || 0}</strong>
                                <span>{spot.name}</span>
                            </li>
                        ))}
                    </ul>
                </>
            )}
            {deleteError && (
                <p className="workout-card__error" role="alert">
                    {deleteError}
                </p>
            )}
        </article>
    );
}

export default WorkoutCard;