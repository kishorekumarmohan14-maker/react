function Sidebar() {
  return (
    <aside className="dashboard-sidebar">
      <nav>
        <ul>
          <li><a href="#overview" className="active">Overview</a></li>
          <li><a href="#analytics">Analytics</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#settings">Settings</a></li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;