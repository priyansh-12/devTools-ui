import { FaBoltLightning } from "react-icons/fa6";
import Styles from "./DevDeck.module.css";

const DevDeck = () => {
  return (
    <div className={Styles.logo}>
      <span className={Styles.logoIcon}>
        <FaBoltLightning />
      </span>
      <span>DevDeck</span>
    </div>
  );
};

export default DevDeck;
