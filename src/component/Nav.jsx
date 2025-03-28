import {
  Grammerly,
  Home,
  Note,
  People,
  Repeat,
  SearchNormal1,
  Setting2,
  Ticket,
} from "iconsax-react";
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

        fontSize: "1em",
        display: "flex",
        position: "relative",
        gap: "10px",
        justifyContent: "flex-start",
      })}
    >
      {title === "Dashboard" && <Home size={20} />}
      {title === "Transactions" && <Repeat size="20" />}
      {title === "Support Tickets" && <Ticket size={20} />}
      {title === "Dispute Resolution" && <Grammerly size={20} />}
      {title === "Users & Accounts" && <People size={20} />}
      {title === "Fraud Monitoring" && <SearchNormal1 size={20} />}
      {title === "Reports & Analytics" && <Note size={20} />}
      {title === "Settings" && <Setting2 size={20} />}
      {title}
      <span> {children}</span>
    </NavLink>
  );
};

export default Nav;
