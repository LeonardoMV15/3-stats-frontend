import { useShots } from "../context/shots.context";
import "../style/Series.css";

function Series({ spotId }) {
  const { getSpotStats, updateSpotStats } = useShots();
  const stats = getSpotStats(spotId);

  return (
    <section className="series" aria-label="Registrar serie">
      <div className="series__fields">
        <label>
          Total Made
          <input
            type="number"
            min="0"
            max={stats.attempted}
            step="1"
            value={stats.made}
            onChange={(event) =>
              updateSpotStats(spotId, "made", event.target.valueAsNumber)
            }
          />
        </label>

        <label>
         Total Shots
          <input
            type="number"
            min={stats.made}
            step="1"
            value={stats.attempted}
            onChange={(event) =>
              updateSpotStats(spotId, "attempted", event.target.valueAsNumber)
            }
          />
        </label>
      </div>
    </section>
  );
}

export default Series;