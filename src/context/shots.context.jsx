import { createContext, useContext, useState } from "react";

const ShotsContext = createContext(null);

export function ShotsProvider({ children }) {
  const [shotsBySpot, setShotsBySpot] = useState({});

  const getSpotStats = (spotId) =>
    shotsBySpot[spotId] ?? { made: 0, attempted: 0 };

  const updateSpotStats = (spotId, field, value) => {
    if (!Number.isInteger(value) || value < 0) return;

    setShotsBySpot((current) => {
      const stats = current[spotId] ?? { made: 0, attempted: 0 };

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
        },
      };
    });
  };

  const recordLiveShot = (spotId, result, shotLimit) => {
    setShotsBySpot((current) => {
      const stats = current[spotId] ?? { made: 0, attempted: 0 };
      if (stats.attempted >= shotLimit) return current;

      return {
        ...current,
        [spotId]: {
          attempted: stats.attempted + 1,
          made: stats.made + (result === "made" ? 1 : 0),
        },
      };
    });
  };

  const resetShots = () => setShotsBySpot({});

  return (
    <ShotsContext.Provider
      value={{ getSpotStats, updateSpotStats, recordLiveShot, resetShots }}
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