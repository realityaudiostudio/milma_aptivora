const Sidebar = () => {
  return (
    <aside style={{ width: 280, background: "#0B5FA5", color: "#fff", padding: "1.5rem", minHeight: "100vh" }}>
      <div style={{ marginBottom: "2rem", fontWeight: 700, fontSize: "1.25rem" }}>MILMA</div>
      <nav>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1rem" }}>
          <li><a href="#" style={{ color: "#fff", textDecoration: "none" }}>Dashboard</a></li>
          <li><a href="#" style={{ color: "#fff", textDecoration: "none" }}>Applications</a></li>
          <li><a href="#" style={{ color: "#fff", textDecoration: "none" }}>Reports</a></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
