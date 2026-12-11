import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header/Header";
import "./MainLayout.css";
function MainLayout() {
  return (
    <div className="main-layout">
      <Sidebar />
      {/* // Hiển thị Sidebar trên tất cả các trang con */}
      <main className="main-layout__content">
        <Header />
        {/* // Hiển thị Header trên tất cả các trang con */}
        <div className="main-layout__content__container">
          <Outlet />
          {/* // Hiển thị component của các route con được chọn trong layout cha */}
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
