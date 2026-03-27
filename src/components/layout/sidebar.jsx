import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="app-sidebar">
      <h3>Modular UI</h3>
      <p style={{ opacity: 0.79, fontSize: "0.9rem", marginBottom: "12px" }}>Component Showcase</p>

      <Link to="/">Introduction</Link>
      <Link to="/buttons">Buttons</Link>
      <Link to="/cards">Cards</Link>
      <Link to="/inputs">Inputs</Link>
    </div>
  );
};

export default Sidebar;