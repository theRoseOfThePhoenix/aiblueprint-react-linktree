import { useCallback, useEffect, useMemo, useState } from "react";

type Habit = {
  id: string;
  name: string;
  week: boolean[]; // index 0..6 -> Mon..Sun
};

const STORAGE_KEY = "habit-tracker-v1";

function generateId(prefix: string = "habit"): string {
  const randomPart = Math.random().toString(36).slice(2, 8);
  const timePart = Date.now().toString(36);
  return `${prefix}-${timePart}-${randomPart}`;
}

const dayLabels = [
  { short: "L", full: "Lundi" },
  { short: "M", full: "Mardi" },
  { short: "M", full: "Mercredi" },
  { short: "J", full: "Jeudi" },
  { short: "V", full: "Vendredi" },
  { short: "S", full: "Samedi" },
  { short: "D", full: "Dimanche" },
];

export default function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabit, setNewHabit] = useState("");

  // Load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Habit[];
        if (Array.isArray(parsed)) setHabits(parsed);
      }
    } catch {}
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    } catch {}
  }, [habits]);

  const canAdd = useMemo(() => newHabit.trim().length > 0, [newHabit]);

  const addHabit = useCallback(() => {
    if (!canAdd) return;
    const habit: Habit = {
      id: generateId(),
      name: newHabit.trim(),
      week: new Array(7).fill(false),
    };
    setHabits((prev) => [habit, ...prev]);
    setNewHabit("");
  }, [canAdd, newHabit]);

  const toggleDay = useCallback((id: string, dayIndex: number) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id
          ? { ...h, week: h.week.map((v, i) => (i === dayIndex ? !v : v)) }
          : h
      )
    );
  }, []);

  const removeHabit = useCallback((id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const resetWeek = useCallback(() => {
    setHabits((prev) => prev.map((h) => ({ ...h, week: new Array(7).fill(false) })));
  }, []);

  return (
    <div className="todo-surface stack-v-lg">
      <div className="stack-v-md">
        <h3 className="heading-2 text-brand-light/90">Traqueur d'habitude</h3>
        <div className="flex items-center gap-3">
          <input
            className="todo-input"
            type="text"
            placeholder="Ajouter une habitude (ex: Méditer)"
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addHabit();
            }}
          />
          <button
            className="todo-add-button todo-add-btn"
            title="Ajouter l'habitude"
            aria-label="Ajouter l'habitude"
            onClick={addHabit}
            disabled={!canAdd}
          >
            <i className="fas fa-plus"></i>
          </button>
          {habits.length > 0 && (
            <button
              className="btn px-3 py-2 border-brand-light/60 bg-gradient-to-br from-brand-cyan/30 to-brand-blue/30 text-white shadow-md"
              onClick={resetWeek}
              title="Réinitialiser la semaine"
            >
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      <div className="stack-v-md">
        {habits.length === 0 && (
          <p className="text-brand-light/80 text-center">
            Aucune habitude pour l'instant. Ajoutez-en une au-dessus.
          </p>
        )}

        {habits.map((habit) => (
          <div
            key={habit.id}
            className="card-glass p-4 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="text-brand-light font-medium">{habit.name}</div>
              <button
                className="todo-delete-button btn min-w-[40px] h-10"
                title="Supprimer l'habitude"
                aria-label="Supprimer l'habitude"
                onClick={() => removeHabit(habit.id)}
              >
                <i className="fas fa-trash"></i>
              </button>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {dayLabels.map((d, i) => {
                const checked = habit.week[i];
                return (
                  <label
                    key={`${habit.id}-${i}`}
                    className="checkbox-base flex flex-col gap-1"
                    title={d.full}
                  >
                    <input
                      type="checkbox"
                      className="absolute opacity-0"
                      checked={checked}
                      onChange={() => toggleDay(habit.id, i)}
                      aria-label={`${d.full} pour ${habit.name}`}
                    />
                    <span
                      className={`checkbox-mark ${
                        checked ? "checkbox-mark-glow" : ""
                      }`}
                      aria-hidden="true"
                    />
                    {checked && <span className="checkbox-tick" aria-hidden="true" />}
                    <span className="text-brand-light/80 text-sm text-center">
                      {d.short}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
