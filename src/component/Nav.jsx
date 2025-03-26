import { NavLink } from "react-router-dom";

const Nav = ({ title, path, children }) => {
  return (
    <NavLink
      to={path}
      style={({ isActive }) => ({
        textDecoration: "none",
        color: "white",
        backgroundColor: isActive
          ? "rgba(81, 121, 254, 0.4)"
          : "rgb(16, 7, 99)",
        cursor: "pointer",
        borderLeft: isActive
          ? "10px solid #3744f9"
          : "10px solid rgb(16, 7, 99)",
        padding: "16px",
        paddingLeft: "35px",
        display: "block",
        fontSize: "1.2rem",
        display: "flex",
        position: "relative",
        justifyContent: "space-between",
      })}
    >
      {title}
      <span> {children}</span>
    </NavLink>
  );
};

export default Nav;
