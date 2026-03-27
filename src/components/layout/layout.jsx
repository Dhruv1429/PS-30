import { useEffect } from "react";
import Sidebar from "./sidebar";
import { Outlet } from "react-router-dom";
import { useTheme } from "../../Context/useTheme";
import "./layout.css";

const Layout = () => {
  const { dark, toggleTheme } = useTheme();

  useEffect(() => {
    document.body.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-main">
        <button className="theme-button" onClick={toggleTheme}>
          {dark ? "Switch to Light" : "Switch to Dark"}
        </button>

        <div className="content-card">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;