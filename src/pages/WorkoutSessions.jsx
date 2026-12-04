import { useEffect, useState } from "react";
import axios from "axios";
import BasketballCourt from "../components/BasketballCourt";
import LiveShot from "../components/LiveShot";
import Series from "../components/Series";
import WorkoutCard from "../components/WorkoutCard";
import { useShots } from "../context/shots.context";
import "../style/WorkoutSessions.css";


const DEFAULT_SHOTS_PER_SPOT = 10;
const SHOT_COUNT_OPTIONS = [5, 10, 15, 20, 25];

function WorkoutSessions() {
  const [workoutData, setWorkoutData] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [shotCountsBySpot, setShotCountsBySpot] = useState({});
  const [shotMode, setShotMode] = useState("live");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const { getSpotStats: getContextSpotStats, resetShots } = useShots();

  useEffect(() => {
    const token = localStorage.getItem("authToken");

    axios
      .get(`${import.meta.env.VITE_API_URL}/api/workouts/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => setWorkoutData(response.data))
      .catch((error) => {
        console.error("No se pudieron cargar los workouts:", error);
      });
  }, []);

  const setShotCountForSpot = (shotCount) => {
    if (selectedSpot === null) return;

    setShotCountsBySpot((currentCounts) => ({
      ...currentCounts,
      [selectedSpot]: shotCount,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const token = localStorage.getItem("authToken");

    if (!token) {
      setSaveError("No hay una sesión activa: falta el token.");
      return;
    }

    const getSpotStats = (spotId) => {
      const stats = getContextSpotStats(spotId);
      const target = shotCountsBySpot[spotId] ?? DEFAULT_SHOTS_PER_SPOT;

      return {
        total: Math.max(target, stats.attempted),
        made: stats.made,
      };
    };

    const leftCorner = getSpotStats(1);
    const leftWing = getSpotStats(2);
    const front = getSpotStats(3);
    const rightWing = getSpotStats(4);
    const rightCorner = getSpotStats(5);
    const spotStats = [leftCorner, leftWing, front, rightWing, rightCorner];

    const newWorkout = {
      title,
      description,
      shoutsCount: spotStats.reduce((total, spot) => total + spot.total, 0),
      madeShots: spotStats.reduce((total, spot) => total + spot.made, 0),
      leftCornerTotal: leftCorner.total,
      leftCornerMade: leftCorner.made,
      leftWingTotal: leftWing.total,
      leftWingMade: leftWing.made,
      frontTotal: front.total,
      frontMade: front.made,
      rightWingTotal: rightWing.total,
      rightWingMade: rightWing.made,
      rightCornerTotal: rightCorner.total,
      rightCornerMade: rightCorner.made,
    };

    setIsSaving(true);
    setSaveError("");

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

      setWorkoutData((previousWorkouts) => [
        ...previousWorkouts,
        response.data,
      ]);
      setTitle("");
      setDescription("");
      setShotCountsBySpot({});
      resetShots();
      setSelectedSpot(null);
      setShotMode("live");
    } catch (error) {
      console.error(
        "No se pudo guardar el workout:",
        error.response?.data ?? error.message
      );
      setSaveError("No se pudo guardar el workout. Inténtalo de nuevo.");
    } finally {
      setIsSaving(false);
    }
  };

  const selectedShotCount =
    selectedSpot === null
      ? DEFAULT_SHOTS_PER_SPOT
      : shotCountsBySpot[selectedSpot] ?? DEFAULT_SHOTS_PER_SPOT;
  const selectedSpotStats =
    selectedSpot === null
      ? { made: 0, attempted: 0 }
      : getContextSpotStats(selectedSpot);

  return (
    <div className="workouts-page">
      <header className="page-heading">
        <p>Training log</p>
        <h1>Your workout space</h1>
        <span>Choose a spot on the court and track each shot.</span>
      </header>

      <form className="workout-entry" onSubmit={handleSubmit}>
        <section className="shot-tracker" aria-label="Live shot tracker">
          <div className="shot-tracker__court">
            <div className="workout-entry__fields">
              <label htmlFor="workout-title">Title</label>
              <input
                id="workout-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />
              <label htmlFor="workout-description">Description</label>
              <input
                id="workout-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                required
              />
            </div>
            <h2>Select a spot</h2>
            <BasketballCourt
              selectedSpot={selectedSpot}
              setSelectedSpot={setSelectedSpot}
            />
          </div>

          {selectedSpot === null ? (
            <p className="shot-tracker__prompt">
              Select a spot on the court to start tracking shots.
            </p>
          ) : (
            <div className="shot-tracker__live">
              <div className="shot-mode-switch" role="group" aria-label="Shot entry mode">
                <button
                  className={`shot-mode-switch__button${
                    shotMode === "live" ? " shot-mode-switch__button--active" : ""
                  }`}
                  type="button"
                  onClick={() => setShotMode("live")}
                  aria-pressed={shotMode === "live"}
                >
                   liveShot
                </button>
                <button
                  className={`shot-mode-switch__button${
                    shotMode === "series" ? " shot-mode-switch__button--active" : ""
                  }`}
                  type="button"
                  onClick={() => setShotMode("series")}
                  aria-pressed={shotMode === "series"}
                >
                  Series
                </button>
              </div>

              <div hidden={shotMode !== "live"}>
                <fieldset className="shot-count-picker">
                  <legend>Shots for this spot</legend>
                  <div className="shot-count-picker__options">
                    {SHOT_COUNT_OPTIONS.map((shotCount) => (
                      <button
                        className={`shot-count-picker__button${
                          selectedShotCount === shotCount
                            ? " shot-count-picker__button--active"
                            : ""
                        }`}
                        type="button"
                        key={shotCount}
                        onClick={() => setShotCountForSpot(shotCount)}
                        disabled={shotCount < selectedSpotStats.attempted}
                        aria-pressed={selectedShotCount === shotCount}
                      >
                        {shotCount}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <LiveShot
                  spotId={selectedSpot}
                  shotCount={selectedShotCount}
                />
              </div>
              <div hidden={shotMode !== "series"}>
                <Series key={selectedSpot} spotId={selectedSpot} />
              </div>
            </div>
          )}
        </section>

        {saveError && (
          <p className="workout-entry__error" role="alert">
            {saveError}
          </p>
        )}
        <button className="workout-entry__submit" type="submit" disabled={isSaving}>
          {isSaving ? "Saving workout..." : "Save workout"}
        </button>
      </form>

      <section className="workouts-list" aria-label="Workout sessions">
        {workoutData.map((workout, index) => (
          <WorkoutCard
            workout={workout}
            onDeleted={(deletedId) =>
              setWorkoutData((previousWorkouts) =>
                previousWorkouts.filter(
                  (item) => (item._id ?? item.id) !== deletedId
                )
              )
            }
            onUpdated={(updatedId, updatedWorkout) =>
              setWorkoutData((previousWorkouts) =>
                previousWorkouts.map((item) =>
                  (item._id ?? item.id) === updatedId
                    ? { ...item, ...updatedWorkout }
                    : item
                )
              )
            }
            key={workout._id ?? workout.id ?? index}
          />
        ))}
      </section>
    </div>
  );
}

export default WorkoutSessions;
