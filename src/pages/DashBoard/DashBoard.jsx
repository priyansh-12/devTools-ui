import { useContext, useState } from "react";
import { AuthContext } from "../../store/AuthContext";
import { displayName } from "../../store/displayName";
import styles from "./dashboard.module.css";
import StatContainer from "./StatContainer";
import CreateProjectForm from "./CreateProjectForm";
import ProjectHeadingAndButton from "./ProjectHeadingAndButton";
import ProjectListsDiv from "./ProjectListsDiv";

const DashBoard = () => {
  const { user } = useContext(AuthContext);
  const [showForm, setShowForm] = useState(false);
  const name = displayName(user);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.welcomeBackTxt}>
          Welcome back{name ? `, ${name}` : ""}
        </h1>
        <p className={styles.subtitle}>Here's what's happening across your projects.</p>
      </header>

      <StatContainer />

      <section>
        <ProjectHeadingAndButton setShowForm={setShowForm} />
        <ProjectListsDiv />
      </section>

      {showForm && <CreateProjectForm setShowForm={setShowForm} user={user} />}
    </div>
  );
};

export default DashBoard;
