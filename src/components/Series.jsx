import { useEffect, useState } from "react";
import { useShots } from "../context/shots.context";
import "../style/Series.css";

function Series({ spotId }) {
  const { getSpotStats, updateSpotStats } = useShots();
  const stats = getSpotStats(spotId);

  const [madeInput, setMadeInput] = useState(String(stats.made));
  const [attemptedInput, setAttemptedInput] = useState(
    String(stats.attempted)
  );

  useEffect(() => {
    setMadeInput(String(stats.made));
    setAttemptedInput(String(stats.attempted));
  }, [spotId, stats.made, stats.attempted]);

  const handleChange = (field, value) => {
    if (field === "made") {
      setMadeInput(value);
    } else {
      setAttemptedInput(value);
    }

    // Deja el campo vacío mientras se edita; solo comparte números válidos.
    if (value === "") return;

    const number = Number(value);
    if (Number.isInteger(number) && number >= 0) {
      updateSpotStats(spotId, field, number);
    }
  };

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
            placeholder="0"
            value={madeInput}
            onChange={(event) => handleChange("made", event.target.value)}
          />
        </label>

        <label>
          Total Shots
          <input
            type="number"
            min={stats.made}
            step="1"
            placeholder="0"
            value={attemptedInput}
            onChange={(event) =>
              handleChange("attempted", event.target.value)
            }
          />
        </label>
      </div>
    </section>
  );
}

export default Series;