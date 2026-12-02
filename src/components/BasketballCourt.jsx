import court from "../assets/court.svg";
import "../style/BasketballCourt.css";

const spots = [
  { id: 1, name: "Left Corner", x: 10, y: 30 },
  { id: 2, name: "Left Wing", x: 22, y: 63 },
  { id: 3, name: "Front", x: 50, y: 82 },
  { id: 4, name: "Right Wing", x: 78, y: 63 },
  { id: 5, name: "Right Corner", x: 90, y: 30 }
];

function BasketballCourt({ selectedSpot, setSelectedSpot }) {
  return (
    <div className="basketball-court">

      <img
        src={court}
        alt="Basketball court"
        className="court-image"
      />

      {spots.map((spot) => (
        <button
          key={spot.id}
          type="button"
          className={`spot-button ${
            selectedSpot === spot.id ? "active" : ""
          }`}
          style={{
            left: `${spot.x}%`,
            top: `${spot.y}%`
          }}
          onClick={() => setSelectedSpot(spot.id)}
          aria-label={spot.name}
          aria-pressed={selectedSpot === spot.id}
        >
          0{spot.id}
        </button>
      ))}

    </div>
  );
}

export default BasketballCourt;