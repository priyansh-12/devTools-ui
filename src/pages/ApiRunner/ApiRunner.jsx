import style from '../../layout/global.module.css';
import ApiConfigForm from './ApiConfigForm';
import ApiConfigFormHeader from './ApiConfigFormHeader';
import EndPointInput from './EndPointInput';
import styles from './ApiRunner.module.css';
import { useRef, useState } from 'react';

const ApiRunner = () =>{

        const [activeTab, setActiveTab] = useState(2);

const isReadOnly = activeTab === 1;

const requestRef = useRef(null);
    const handleSubmit = () => {
    const { method, url } = requestRef.current.getValues();

    console.log("Method:", method);
    console.log("URL:", url);
  };


        return(
       
            <div >
                    <ApiConfigFormHeader setActiveTab={setActiveTab} activeTab={activeTab}/>
                   <div className={styles.col}>
        
                    <EndPointInput isReadOnly={isReadOnly}  ref={requestRef} />
                    <ApiConfigForm/>
                    </div>
            </div>
             
        );
}

export default ApiRunner;