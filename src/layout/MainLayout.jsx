import { useContext } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { AuthContext } from "../store/AuthContext";
import SideBar from "./SideBar";
import Styles from "./mainLayout.module.css";
import DevDeck from "./DevDeck";

const MainLayout = () => {
  const { user } = useContext(AuthContext);
  // The ER editor uses the whole area next to the sidebar (no padding, no width cap).
  const fullBleed = /^\/erdiagram\/[^/]+/.test(useLocation().pathname);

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

      {fullBleed ? (
        <main className={Styles.outletFull}>
          <Outlet />
        </main>
      ) : (
        <main className={Styles.outlet}>
          <div className={Styles.outletInner}>
            <Outlet />
          </div>
        </main>
      )}
    </div>
  );
};

export default MainLayout;
