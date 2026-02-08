export default function Calendar({ slots, selectedTime, onSelect }) {
  return (
    <div className="calendar">
      <p className="calendar-title">Available time slots</p>
      <div className="slot-grid" role="list">
        {slots.map((slot) => (
          <button
            key={slot}
            type="button"
            className={slot === selectedTime ? "slot active" : "slot"}
            aria-pressed={slot === selectedTime}
            onClick={() => onSelect(slot)}
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}
