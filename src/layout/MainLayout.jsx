import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";
import Styles from "./mainLayout.module.css";
import DevDeck from "./DevDeck";

const MainLayout = () => {
  return (
    <div className={Styles.mainLayout}>
      <aside className={Styles.sidebar}>
        <div className={Styles.logoWrap}>
          <DevDeck />
        </div>
        <SideBar />
      </aside>

      <main className={Styles.outlet}>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
