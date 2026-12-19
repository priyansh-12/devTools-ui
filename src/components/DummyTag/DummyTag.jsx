import styles from "./dummyTag.module.css";

/**
 * Marks UI that shows dummy data. `api` names the backend endpoint that will replace it;
 * it appears on hover. Search the code for DummyTag to find every place still on dummy data.
 */
const DummyTag = ({ api }) => (
  <span className={styles.tag} title={api ? `Dummy data. Needs: ${api}` : "Dummy data"}>
    Dummy data
  </span>
);

export default DummyTag;
