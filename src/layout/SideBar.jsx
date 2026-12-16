import { FaDatabase } from "react-icons/fa6";
import { FaUserAlt } from "react-icons/fa";
import { MdOutlineDirectionsRun } from "react-icons/md";
import { LuLayoutDashboard } from "react-icons/lu";
import { NavLink } from "react-router-dom";
import Styles from "./mainLayout.module.css";

const linkClass = ({ isActive }) =>
  isActive ? `${Styles.navLink} ${Styles.active}` : Styles.navLink;

const SideBar = () => {
  return (
    <nav>
      <ul className={Styles.nav}>
        <li>
          <NavLink to="/dashboard" className={linkClass}>
            <LuLayoutDashboard />
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/erdiagram" className={linkClass}>
            <FaDatabase />
            <span>ER Editor</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/apirunner" className={linkClass}>
            <MdOutlineDirectionsRun />
            <span>API Runner</span>
          </NavLink>
        </li>
        <li>
          <a href="#" className={Styles.navLink}>
            <FaUserAlt />
            <span>Profile</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default SideBar;
