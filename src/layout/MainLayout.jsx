import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../store/AuthContext";
import SideBar from "./SideBar";
import Styles from "./mainLayout.module.css";
import DevDeck from "./DevDeck";

const MainLayout = () => {
  const { user } = useContext(AuthContext);

  // Pages with the sidebar need a signed-in user.
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className={Styles.mainLayout}>
      <aside className={Styles.sidebar}>
        <div className={Styles.logoWrap}>
          <DevDeck />
        </div>
        <SideBar />
      </aside>

      <main className={Styles.outlet}>
        <div className={Styles.outletInner}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
