import CreateProjectButton from "./CreateProjectButton";
import styles from "./dashboard.module.css";

const ProjectHeadingAndButton =({setShowForm})=>{

    return (
             <div className={styles.middleDiv}>

        <div>
                   <h2 className={styles.yourProjects}>Your Projects</h2>
        </div>
        <CreateProjectButton setShowForm={setShowForm}/>        
    </div>
    );

}

export default ProjectHeadingAndButton;