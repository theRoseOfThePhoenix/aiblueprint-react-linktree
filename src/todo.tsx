import { useCallback, useMemo, useState } from "react";

type Task = {
  id: string;
  text: string;
  completed: boolean;
};

function generateId(prefix: string = "task"): string {
  const randomPart = Math.random().toString(36).slice(2, 8);
  const timePart = Date.now().toString(36);
  return `${prefix}-${timePart}-${randomPart}`;
}

export default function Todo() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [removingIds, setRemovingIds] = useState<Set<string>>(new Set());

  const canAdd = useMemo(() => newTask.trim().length > 0, [newTask]);

  const addTask = useCallback(() => {
    if (!canAdd) return;
    const task: Task = {
      id: generateId(),
      text: newTask.trim(),
      completed: false,
    };
    setTasks((prev) => [task, ...prev]);
    setNewTask("");
  }, [canAdd, newTask]);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const removeTask = useCallback((id: string) => {
    setRemovingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    // Wait for animation to play before removing
    setTimeout(() => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setRemovingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 600);
  }, []);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        addTask();
      }
    },
    [addTask]
  );

  return (
    <div className="todo-container todo-surface">
      <div className="todo-input-row">
        <input
          className="todo-input"
          type="text"
          placeholder="Ajouter une tâche..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <button
          className="todo-add-button todo-add-btn"
          title="Ajouter"
          onClick={addTask}
          disabled={!canAdd}
          aria-label="Ajouter la tâche"
        >
          <i className="fas fa-rocket"></i>
        </button>
      </div>

      <ul className="todo-list">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`todo-item ${task.completed ? "completed" : ""} ${
              removingIds.has(task.id) ? "removing" : ""
            }`}
          >
            <label className="todo-check checkbox-base">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="absolute opacity-0"
              />
              <span
                className={`checkmark checkbox-mark ${
                  task.completed ? "checkbox-mark-glow" : ""
                }`}
                aria-hidden="true"
              ></span>
              {task.completed && (
                <span className="checkbox-tick" aria-hidden="true"></span>
              )}
            </label>
            <span className="todo-text">{task.text}</span>
            <button
              className="todo-delete-button btn min-w-[40px] h-10"
              title="Supprimer"
              aria-label="Supprimer la tâche"
              onClick={() => removeTask(task.id)}
            >
              <i className="fas fa-trash"></i>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
