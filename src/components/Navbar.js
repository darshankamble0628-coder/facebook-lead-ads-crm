import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Facebook Lead ads CRM</h2>

      <ul>
        <li>Dashboard</li>
        <li>Leads</li>
        <li>Add Lead</li>
        <li>Logout</li>
      </ul>
    </nav>
  );
}

export default Navbar;