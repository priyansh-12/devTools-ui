import styles from './projectDiv.module.css'

const ProjectDiv =({project})=>{

    return (
        <>
        
<div className={styles.projectCard}>
  <div className={styles.projectIcon}>✦</div>

  <div className={styles.projectInfo}>
    <span className={styles.projectLabel}>FEATURED PROJECT</span>
    <h3>{project.name}</h3>
  </div>

  <div className={styles.projectArrow}>↗</div>
  <div className={styles.projectLine}></div>
</div>

        </>
    )
}

export default ProjectDiv;