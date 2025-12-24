import "./App.css";
import { Dashboard } from "./components/dashboard/dashboard";
import { Sidebar } from "./components/sidebar/sidebar";

function App() {
  return (
    <main
      className="
        grid gap-6 
        grid-cols-1
        md:grid-cols-[auto_1fr]
      "
    >
      <Sidebar />
      <Dashboard />
    </main>
  );
}

export default App;
