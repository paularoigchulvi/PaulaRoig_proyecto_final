function Switch({ view, setView }) {
  return (
    <div className="switch">
      <button
        onClick={() => setView("grid")}
        className={view === "grid" ? "active" : ""}
      >
        Grid
      </button>

      <button
        onClick={() => setView("column")}
        className={view === "column" ? "active" : ""}
      >
        Columnas
      </button>
    </div>
  );
}

export default Switch;
