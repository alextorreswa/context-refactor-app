import UserProfile from "./UserProfile";

function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Sidebar</h3>
      <p>This component also does not pass user props anymore.</p>
      <UserProfile />
    </div>
  );
}

export default Sidebar;