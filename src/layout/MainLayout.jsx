import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";
import Styles from "./mainLayout.module.css";
import DevDeck from "./DevDeck";
import style from './global.module.css';


const MainLayout = () => {
    return (
 

        <div className={`${Styles.mainLayout} ${style.backgroundDiv}`}>
            <div className={Styles.sidebarContainer}>
                <div>
                  <DevDeck/>
               </div>
                <div className={Styles.side}>
                  <SideBar />
               </div>
           </div>


            <div className={Styles.outletContainer}>
                 <Outlet/>
            </div>
        </div>
    );
};

export default MainLayout;