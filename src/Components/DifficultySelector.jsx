
const difficulties = ["Easy", "Medium", "Hard"];

function DifficultySelector({ selected, onSelect }) {
  return (
    <div className="difficulty-options">

      {difficulties.map((level) => (
        <button
          key={level}
          className={`difficulty-btn ${
            selected === level ? "active" : ""
          }`}
          onClick={() => onSelect(level)}
          aria-pressed={selected === level}
        >
          {level}
        </button>
      ))}

    </div>
  );
}

export default DifficultySelector;
