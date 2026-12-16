import RequestConfigTabs from "./RequestConfigTabs";
import style from './RequestConfig.module.css';
import RequestChecks from "./RequestChecks";

const HeaderPayload = () =>{

    return(

        <div className={style.two}>

          <RequestConfigTabs/>
        <RequestChecks/>
      
  </div>
    );

}
export default HeaderPayload;