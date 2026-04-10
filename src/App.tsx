import "./styles/app.css";
import { useTasks } from "./hooks/useTask";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { useState, useEffect } from "react";

function App() {
  // Hook principal
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();

  // Estado de filtros
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  // Dark mode persistente
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });
  
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  
  // Filtrar tareas
  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className={dark ? "container dark" : "container"}>
      <h1>TaskFlow Pro</h1>

      {/* BOTÓN DARK MODE */}
      <button onClick={() => setDark(!dark)}>
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>

      {/* FILTROS */}
      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          Todas
        </button>
        <button
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          Pendientes
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completadas
        </button>
      </div>

      {/* FORMULARIO */}
      <TaskForm onAdd={addTask} />

      {/* CONTADOR */}
      <p className="counter">
        📌 {tasks.length} tareas | ✅ {tasks.filter(t => t.completed).length} completadas
      </p>

      {/* LISTA */}
      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        />
    </div>
  );
}

export default App;