import { FaBoltLightning } from "react-icons/fa6";
import Styles from './DevDeck.module.css';

const DevDeck=() =>{

       return (
    <div className={Styles.logoContainer}>
      <h2 className={Styles.logo}>
        <FaBoltLightning className={Styles.logoIcon} />
        <span>DevDeck</span>
      </h2>
    </div>
  );

}
export default DevDeck;