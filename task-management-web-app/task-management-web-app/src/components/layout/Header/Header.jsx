import "./Header.css";
import { useLocation } from "react-router-dom";
import { Bell } from "lucide-react";
function Header() {
  const location = useLocation();
  //   Lấy đường dẫn hiện tại từ useLocation để xác định trang đang được hiển thị.
  const breadCumbsMap = {
    "/": "Dashboard",
    "/tasks": "All Tasks",
    "/completed-tasks": "Completed Tasks",
  };

  return (
    <header className="header">
      <div className="header__left">
        <span className="header__title">WorkSpace</span>
        <span> / </span>
        <span style={{ fontWeight: "bold" }}>
          {breadCumbsMap[location.pathname]}
        </span>
      </div>
      <div className="header__right">
        <div className="header__search">
          <input type="text" placeholder="Search..." />
        </div>
        <button className="header__notification">
          <Bell />
        </button>
      </div>
    </header>
  );
}
export default Header;
