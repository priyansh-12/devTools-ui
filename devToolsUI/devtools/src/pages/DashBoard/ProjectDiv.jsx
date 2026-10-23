import styles from './projectDiv.module.css'

const ProjectDiv =({project})=>{

  console.log("Project recevied",project);
    return (
        <>
        
<div className={styles.projectCard}>
<h3>{project.projectName}</h3>
<br />
<h6>{project.projectDescription}</h6>


</div>
        </>
    )
}

export default ProjectDiv;