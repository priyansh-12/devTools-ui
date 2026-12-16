import style from './apiRunnerFormHeader.module.css';

const ApiConfigFormHeader = ({setActiveTab , activeTab}) =>{

    return (
       <div className={style.seg} role="tablist">
        
        <button className={activeTab === 2 ? style.on : ""} onClick={() => setActiveTab(2)}>
          <em>1</em>Configure
          </button>
        
           <button className={activeTab === 1 ? style.on : ""} onClick={() => setActiveTab(1)}>
            <em>2</em>Run
            </button>
       
        </div>
          );
}

export default ApiConfigFormHeader;