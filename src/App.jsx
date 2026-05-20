import "./App.css";
import { UserProvider } from "./UserContext";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <UserProvider>
      <div className="app">
        <h1>Context Refactor App</h1>
        <Dashboard />
      </div>
    </UserProvider>
  );
}

export default App;