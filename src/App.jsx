import AddMilk from "./components/AddMilk";
import Dashboard from "./components/Dashboard";
import Records from "./components/Records";

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center mb-8">
          🥛 Milk Collection Tracker
        </h1>

        <Dashboard />

        <div className="mt-6">
          <AddMilk />
        </div>

        <div className="mt-6">
          <Records />
        </div>
      </div>
    </div>
  );
}

export default App;