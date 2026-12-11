import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashBoard from "../pages/DashBoard/DashBoard";
import LoginPage from "../pages/Login/LoginPage";
import TaskPage from "../pages/Tasks/TaskPage";
import NotFoundPage from "../pages/NotFound/NotFound";
import MainLayout from "../layouts/MainLayout";
function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route cha */}
        <Route element={<MainLayout />}>
          {/* Route DashBoard dùng layout cha */}
          <Route path="/" element={<DashBoard />} />
          {/* Route TaskPage dùng layout cha */}
          <Route path="/tasks" element={<TaskPage />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
export default AppRouter;
