package com.devtools.devtoolsservice.service.impl;

import com.devtools.devtoolsapi.model.ApiExecutionLogs;
import com.devtools.devtoolsapi.model.HttpRequest;
import com.devtools.devtoolsapi.model.ApiExecutionIntegrationLog;
import com.devtools.devtoolsapi.wrapper.HttpRequestWrapper;
import com.devtools.devtoolsservice.exception.BusinessException;
import com.devtools.devtoolsservice.helpers.HttpRequestHelper;
import com.devtools.devtoolsservice.repository.ApiExecutionLogsRepository;
import com.devtools.devtoolsservice.repository.HttpRequestIntegrationLogRepository;
import com.devtools.devtoolsservice.service.ApiExecutionService;
import com.devtools.devtoolsservice.utils.WebClientUtil;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Service;

@Service
public class ApiExecutionServiceImpl implements ApiExecutionService {

    private static final Logger log =
            LogManager.getLogger(ApiExecutionServiceImpl.class);

    @Autowired
    HttpRequestIntegrationLogRepository httpRequestIntegrationLogRepository;

    @Autowired
    ApiExecutionLogsRepository apiExecutionLogsRepository;

    @Autowired
    WebClientUtil webClientUtil;

    @Override
     public void executeApi(HttpRequest httpRequest)
     {
         log.info("Inside method for hitting the API :{} ",httpRequest.getEndPoint());
         try{
             ApiExecutionIntegrationLog httpRequestIntegrationLog = new ApiExecutionIntegrationLog();
             httpRequestIntegrationLog.setHttpRequest(httpRequest);
             httpRequestIntegrationLog.setStatus("IN_PROGRESS");
             httpRequestIntegrationLogRepository.save(httpRequestIntegrationLog);
             log.info("Http Request Integeration log Created");

             processTheApisLoops(httpRequestIntegrationLog,httpRequest);
             httpRequestIntegrationLog.setStatus("COMPELETED");
             httpRequestIntegrationLogRepository.save(httpRequestIntegrationLog);

         }catch(BusinessException be){
             log.error("Error occured in process of executing the the API :{} :{} ",be.getMessage(),be.getStackTrace());
            throw new BusinessException(be.getMessage());
         }
     }

     public void processTheApisLoops(ApiExecutionIntegrationLog httpRequestIntegrationLog, HttpRequest httpRequest){

        log.info("Moving forward with the procesing in Loops :{} ",httpRequest.getTotalRequest());
        switch(httpRequest.getHttpType()){

            case "GET":
            {
                handleHttpWithoutBodyRequest(httpRequestIntegrationLog,httpRequest);
                break;
            }
            case "POST", "PUT","PATCH" :
            {
                handleHttpWithBodyRequest(httpRequestIntegrationLog,httpRequest);
                break;
            }
            case "DELETE":
            {
                //processWithDelete();
                break;
            }

            default:{
                throw new BusinessException("Unsupported Http method");
            }
        }

     }

     private void handleHttpWithoutBodyRequest(ApiExecutionIntegrationLog httpRequestIntegrationLog, HttpRequest httpRequest){
        log.info("Going to start hitting the API of Get ");
         for(int i=0;i<httpRequest.getTotalRequest();i++){

             ApiExecutionLogs apiExecutionLogs = new ApiExecutionLogs();
             apiExecutionLogs.setHttpRequestIntegrationLogId(httpRequestIntegrationLog);
             apiExecutionLogs.setStartingTime(System.currentTimeMillis());
             apiExecutionLogs.setStatus(ApiExecutionLogs.Status.IN_PROGRESS);

             apiExecutionLogsRepository.save(apiExecutionLogs);

             try{
                log.debug("Going to Hit the API :{} times ",i);
                HttpRequestWrapper httpRequestWrapper = webClientUtil.sendGetRequest(httpRequest.getHeaderMap (),httpRequest.getEndPoint());
                log.info("Response Received :{} ",httpRequestWrapper.getResponse());
                 apiExecutionLogs.setApiResponse(httpRequestWrapper.getResponse());
                 apiExecutionLogs.setStatusCode(httpRequestWrapper.getStatusCode());
                 apiExecutionLogs.setStatus(ApiExecutionLogs.Status.valueOf(ApiExecutionLogs.Status.COMPLETED.name()));
                 apiExecutionLogsRepository.save(apiExecutionLogs);
             }catch(Exception e){
                 log.error("Error while Request the Get API  :{} :{} ",e.getMessage(),e.getStackTrace());
                 apiExecutionLogs.setApiResponse("FAILED");
                 apiExecutionLogs.setStatus(ApiExecutionLogs.Status.valueOf(ApiExecutionLogs.Status.FAILED.name()));
                 apiExecutionLogsRepository.save(apiExecutionLogs);
             }
         }
         log.info("API Execution Completed");
     }

    private void handleHttpWithBodyRequest(ApiExecutionIntegrationLog httpRequestIntegrationLog, HttpRequest httpRequest){
        log.info("Going to start hitting the API of Get ");

        HttpMethod httpRequestType = HttpRequestHelper.validateAndGiveHttpType(httpRequest.getHttpType());

        for(int i=0;i<httpRequest.getTotalRequest();i++){

            ApiExecutionLogs apiExecutionLogs = new ApiExecutionLogs();
            apiExecutionLogs.setHttpRequestIntegrationLogId(httpRequestIntegrationLog);
            apiExecutionLogs.setStartingTime(System.currentTimeMillis());
            apiExecutionLogs.setStatus(ApiExecutionLogs.Status.IN_PROGRESS);

            apiExecutionLogsRepository.save(apiExecutionLogs);

            try{
                log.debug("Going to Hit the API :{} times ",i);
                HttpRequestWrapper httpRequestWrapper = webClientUtil.handleHttpRequest(httpRequest.getHeaderMap (),httpRequest.getEndPoint(),httpRequest.getPayload(),httpRequestType);
                log.info("Response Received :{} ",httpRequestWrapper.getResponse());
                apiExecutionLogs.setApiResponse(httpRequestWrapper.getResponse());
                apiExecutionLogs.setStatusCode(httpRequestWrapper.getStatusCode());
                apiExecutionLogs.setStatus(ApiExecutionLogs.Status.valueOf(ApiExecutionLogs.Status.COMPLETED.name()));
                apiExecutionLogsRepository.save(apiExecutionLogs);
            }catch(Exception e){
                log.error("Error while Request the Get API  :{} :{} ",e.getMessage(),e.getStackTrace());
                apiExecutionLogs.setApiResponse("FAILED");
                apiExecutionLogs.setStatus(ApiExecutionLogs.Status.valueOf(ApiExecutionLogs.Status.FAILED.name()));
                apiExecutionLogsRepository.save(apiExecutionLogs);
            }
        }
        log.info("API Execution Completed");
    }
}
