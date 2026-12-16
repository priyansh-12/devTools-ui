import styles from './CreateProjectButton.module.css';

const CreateProjectButton =({setShowForm})=>{
    
    
    return (
                <div className={styles.buttonDiv}>
             <button  type="button"  className= {styles.createButton} onClick={() => setShowForm(true)}>
         <span className="plus-icon">+</span>
  <span>Create Project</span>
      
        </button>
        </div>
    );
}
export default CreateProjectButton;