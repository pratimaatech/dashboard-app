import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div 
      style={{
        background: "linear-gradient(135deg, rgb(12, 13, 29) 0%, rgb(14, 24, 49) 50%, rgb(23, 34, 68) 100%)",
        minHeight: "100vh"
      }}
      className="flex font-sans overflow-hidden"
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Right Section */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />

        <div className="flex-1 overflow-y-auto bg-transparent">
          <Outlet />
        </div>
      </div>
    </div>
  );
}