import Sidebar from "./Sidebar";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>This component no longer receives or passes user props.</p>
      <Sidebar />
    </div>
  );
}

export default Dashboard;