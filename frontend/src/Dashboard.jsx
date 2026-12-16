
function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome to Student Management System</p>

      <div className="cards">

        <div className="card">
          <h3>Total Students</h3>
          <h2>250</h2>
        </div>

        <div className="card">
          <h3>Active Conflicts</h3>
          <h2>12</h2>
        </div>

        <div className="card">
          <h3>Resolved Conflicts</h3>
          <h2>85</h2>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
