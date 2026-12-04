import { createContext, useContext, useState } from "react";

const ShotsContext = createContext(null);

export function ShotsProvider({ children }) {
  const [shotsBySpot, setShotsBySpot] = useState({});

  const getSpotStats = (spotId) =>
    shotsBySpot[spotId] ?? { made: 0, attempted: 0, liveResults: [] };

  const updateSpotStats = (spotId, field, value) => {
    if (!Number.isInteger(value) || value < 0) return;

    setShotsBySpot((current) => {
      const stats = current[spotId] ?? {
        made: 0,
        attempted: 0,
        liveResults: [],
      };

      if (field === "made") {
        return {
          ...current,
          [spotId]: {
            ...stats,
            made: Math.min(value, stats.attempted),
          },
        };
      }

      return {
        ...current,
        [spotId]: {
          attempted: value,
          made: Math.min(stats.made, value),
          liveResults: stats.liveResults,
        },
      };
    });
  };

  const recordLiveShot = (spotId, result, shotLimit) => {
    setShotsBySpot((current) => {
      const stats = current[spotId] ?? {
        made: 0,
        attempted: 0,
        liveResults: [],
      };
      if (stats.attempted >= shotLimit) return current;

      return {
        ...current,
        [spotId]: {
          attempted: stats.attempted + 1,
          made: stats.made + (result === "made" ? 1 : 0),
          liveResults: [...stats.liveResults, result],
        },
      };
    });
  };

  const undoLastLiveShot = (spotId) => {
    setShotsBySpot((current) => {
      const stats = current[spotId] ?? {
        made: 0,
        attempted: 0,
        liveResults: [],
      };
      const lastResult = stats.liveResults.at(-1);
      if (!lastResult || stats.attempted === 0) return current;

      return {
        ...current,
        [spotId]: {
          attempted: stats.attempted - 1,
          made: Math.max(0, stats.made - (lastResult === "made" ? 1 : 0)),
          liveResults: stats.liveResults.slice(0, -1),
        },
      };
    });
  };

  const resetShots = () => {
    setShotsBySpot({});
  };

  return (
    <ShotsContext.Provider
      value={{
        getSpotStats,
        updateSpotStats,
        recordLiveShot,
        undoLastLiveShot,
        resetShots,
      }}
    >
      {children}
    </ShotsContext.Provider>
  );
}

export function useShots() {
  const context = useContext(ShotsContext);

  if (!context) {
    throw new Error("useShots debe usarse dentro de ShotsProvider");
  }

  return context;
}