import { useRef } from "react";

export default function Dashboard({ subjects, stats, addSubject, deleteSubject, toggleSubject }) {
  // useRef: focus input
  const inputRef = useRef(null);
  let temp = "";

  const add = () => {
    if (!temp.trim()) return;
    addSubject(temp.trim());
    temp = "";
    inputRef.current.value = "";
    inputRef.current.focus();
  };

  return (
    <section className="section">
      <div className="stats">
        <div>Total: {stats.total}</div>
        <div>Completed: {stats.completed}</div>
        <div>Pending: {stats.pending}</div>
      </div>

      <div className="add-row">
        <input ref={inputRef} placeholder="Add subject..." onChange={e => temp = e.target.value} onKeyDown={e => e.key === "Enter" && add()} />
        <button onClick={add}>Add</button>
      </div>

      <div className="list">
        {subjects.map(s => (
          <div key={s.id} className={`item ${s.completed? "done" : ""}`}>
            <span onClick={() => toggleSubject(s.id)}>{s.name}</span>
            <button onClick={() => deleteSubject(s.id)}>X</button>
          </div>
        ))}
      </div>
    </section>
  );
}