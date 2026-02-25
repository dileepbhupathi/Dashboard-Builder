import "./App.css";
import Dashboard from "./components/Dashboard/Dashboard";
import { useDashboardStore } from "./store/dashboardStore";

export default function App() {
  const addWidget = useDashboardStore(
    (s) => s.addWidget
  );
  const widgets = useDashboardStore(s => s.widgets);

  const exists = (type: string) =>
    widgets.some(w => w.type === type);

  return (
    <>
      <div className="toolbar">
        <button disabled={exists("todo")}
          onClick={() => addWidget("todo")}>
          Add Todo
        </button>

        <button disabled={exists("notes")}
          onClick={() => addWidget("notes")}>
          Add Notes
        </button>

        <button disabled={exists("weather")}
          onClick={() => addWidget("weather")}>
          Add Weather
        </button>

        <button disabled={exists("chart")}
          onClick={() => addWidget("chart")}>
          Add Chart
        </button>
      </div>

      <div className="dashboard-container">
        <Dashboard />
      </div>
    </>
  );
}