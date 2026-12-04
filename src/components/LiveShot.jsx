import { TbArrowBackUp } from "react-icons/tb";
import { useShots } from "../context/shots.context";
import "../style/LiveShot.css";

function LiveShot({ spotId, shotCount }) {
  const { getSpotStats, recordLiveShot, undoLastLiveShot } = useShots();
  const stats = getSpotStats(spotId);
  const dotCount = Math.max(shotCount, stats.attempted);

  return (
    <section className="live-shot" aria-label={`Shots for spot ${spotId}`}>
      <h2>Spot 0{spotId}</h2>
      <p className="live-shot__progress">
        {stats.attempted} / {dotCount} tiros realizados
      </p>

      <div className="live-shot__actions">
        <button
          className="live-shot__button live-shot__button--made"
          type="button"
          disabled={stats.attempted >= shotCount}
          onClick={() => recordLiveShot(spotId, "made", shotCount)}
        >
          MADE +1
        </button>
        <button
          className="live-shot__button live-shot__button--missed"
          type="button"
          disabled={stats.attempted >= shotCount}
          onClick={() => recordLiveShot(spotId, "missed", shotCount)}
        >
          MISSED +1
        </button>
        <button
          className="live-shot__button live-shot__button--undo"
          type="button"
          disabled={stats.liveResults.length === 0}
          onClick={() => undoLastLiveShot(spotId)}
          aria-label="Undo the last shot"
          title="Undo the last shot"
        >
          <TbArrowBackUp aria-hidden="true" />
        </button>
      </div>

      <div className="live-shot__dots" aria-label="Shot results">
        {Array.from({ length: dotCount }, (_, index) => {
          const result =
            index < stats.made
              ? "made"
              : index < stats.attempted
                ? "missed"
                : "";

          return (
            <span
              key={index}
              className={`live-shot__dot${result ? ` live-shot__dot--${result}` : ""}`}
              role="img"
              aria-label={`Tiro ${index + 1}: ${
                result === "made"
                  ? "anotado"
                  : result === "missed"
                    ? "fallado"
                    : "sin registrar"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}

export default LiveShot;