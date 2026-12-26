import { LuCodeXml, LuLayoutGrid, LuUser, LuWorkflow } from "react-icons/lu";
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
            <LuLayoutGrid aria-hidden="true" />
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/erdiagram" className={linkClass}>
            <LuWorkflow aria-hidden="true" />
            <span>ER Editor</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/apirunner" className={linkClass}>
            <LuCodeXml aria-hidden="true" />
            <span>API Runner</span>
          </NavLink>
        </li>
        <li>
          <a href="#" className={Styles.navLink}>
            <LuUser aria-hidden="true" />
            <span>Profile</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default SideBar;
