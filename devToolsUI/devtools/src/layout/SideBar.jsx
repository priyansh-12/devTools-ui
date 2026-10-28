import 'bootstrap/dist/css/bootstrap.min.css';
import { FaDatabase } from "react-icons/fa6";
import { FaUserAlt } from "react-icons/fa";
import { MdOutlineDirectionsRun } from "react-icons/md";  
import { LuLayoutDashboard } from "react-icons/lu";
import { NavLink } from "react-router-dom";
const SideBar = () => {

    return(<>
<div className="d-flex flex-column flex-shrink-0 p-3 bg-light main-side-bar" style={{ width: '280px',height:'100vh' }}>
    <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-dark text-decoration-none">
      <svg className="bi me-2" width="40" height="32"><use xlinkHref="#bootstrap"></use></svg>
    
    </a>
   
    <ul className="nav nav-pills flex-column mb-auto">
      <li className="nav-item">
        <NavLink to="/dashboard" className={({ isActive }) =>  `nav-link ${isActive ? "active" : "link-dark"}` }>
          <svg className="bi me-2" width="16" height="16"><use xlinkHref="#home"></use></svg>
        
            <LuLayoutDashboard />  <span>Dashboard</span>
        </NavLink>

      </li>

      <li>
  <NavLink   to="/erdiagram" className={({ isActive }) =>  `nav-link ${isActive ? "active" : "link-dark"}` }>
          <svg className="bi me-2" width="16" height="16"><use xlinkHref="#speedometer2"></use></svg>
     
            <FaDatabase /> <span>ER Editor</span>
        
    </NavLink>
      </li>

      <li>

        <NavLink to="/apirunner" className={({ isActive }) =>  `nav-link ${isActive ? "active" : "link-dark"}` }>
          <svg className="bi me-2" width="16" height="16"><use xlinkHref="#table"></use></svg>

            <MdOutlineDirectionsRun /><span>API Runner</span>
    </NavLink>

      </li>
      <li>
        <a href="#" className="nav-link link-dark">
          <svg className="bi me-2" width="16" height="16"><use xlinkHref="#grid"></use></svg>
         <FaUserAlt /> Profile
        </a>
      </li>
      <li>
       
      </li>
    </ul>

    
  </div>
  </>
    );

}

export default SideBar;