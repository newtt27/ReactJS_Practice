import { NavLink } from "react-router-dom";
import logo from "../../assets/icon/Daymark wordmark.png";
import "./Sidebar.css";
function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <header className="header">
          <img src={logo} alt="Daymark Logo" />
        </header>
      </div>
      <nav className="sidebar__nav">
        <NavLink to="/" className="sidebar__nav__item">
          DashBoard
        </NavLink>
        <NavLink to="/tasks" className="sidebar__nav__item">
          All Tasks
        </NavLink>
        <NavLink to="/completed-tasks" className="sidebar__nav__item">
          Completed Tasks
        </NavLink>
      </nav>
    </aside>
  );
}
export default Sidebar;
