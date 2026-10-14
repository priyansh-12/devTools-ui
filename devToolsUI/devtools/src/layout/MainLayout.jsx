import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";
import Styles from "./mainLayout.module.css";
import DevDeck from "./DevDeck";


const MainLayout = () => {
    return (
        <div className={Styles.mainLayout}>
            <div className={Styles.sidebarContainer}>
                <DevDeck/>
            <SideBar />
        </div>
            <div className={Styles.outletContainer}>
                 <Outlet/>
            </div>
        </div>
    );
};

export default MainLayout;