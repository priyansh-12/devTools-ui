package com.devtools.devtoolsservice.service.impl;

import com.devtools.devtoolsapi.model.HttpRequest;
import com.devtools.devtoolsservice.exception.BusinessException;
import com.devtools.devtoolsservice.helpers.HttpRequestHelper;
import com.devtools.devtoolsservice.repository.HttpRequestRepository;
import com.devtools.devtoolsservice.service.ApiExecutionService;
import com.devtools.devtoolsservice.service.HttpRequestService;
import com.devtools.devtoolsservice.utils.DevToolsConstants;
import com.devtools.devtoolsservice.utils.ExceptionMessage;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class HttpRequestServiceImpl implements HttpRequestService {

    @Autowired
    HttpRequestRepository httpRequestRepository;

    @Autowired
    ApiExecutionService apiExecutionService;

    private static final Logger log =
            LogManager.getLogger(HttpRequestServiceImpl.class);


    @Override
    public HttpRequest createHttpRequest(HttpRequest httpRequest) {
        log.info("Inside method Create Http Request For saving the Http Request :{} ",httpRequest);
        return httpRequestRepository.save(httpRequest);
    }


    @Override
    public String startApiExecution(Integer httpRequestId){
        try{
            log.info("Inside method start Api Execution with Http Request Id :{} ",httpRequestId);
            HttpRequest httpRequest = httpRequestRepository.findById(httpRequestId)
                    .orElseThrow(() -> new BusinessException("Http Request Not Found"));

            HttpRequestHelper.validateBeforeExecution(httpRequest);
            apiExecutionService.executeApi(httpRequest);
            return DevToolsConstants.SUCCESS_JSON;
        }catch(Exception e){
            log.error("Error occured while Starting the Process API Execution :{} :{} ",e.getMessage(),e.getStackTrace());
            return DevToolsConstants.FAILURE_JSON;
        }
    }
}
