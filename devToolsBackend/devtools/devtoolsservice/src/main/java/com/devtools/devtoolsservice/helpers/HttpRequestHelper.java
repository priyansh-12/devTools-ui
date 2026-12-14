package com.devtools.devtoolsservice.helpers;

import com.devtools.devtoolsapi.model.HttpRequest;
import com.devtools.devtoolsservice.exception.BusinessException;
import com.devtools.devtoolsservice.service.impl.HttpRequestServiceImpl;
import com.devtools.devtoolsservice.utils.ExceptionMessage;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;

@Component
public class HttpRequestHelper {

    private static final Logger log =
            LogManager.getLogger(HttpRequestHelper.class);


    public static void validateBeforeExecution(HttpRequest httpRequest){
        if(httpRequest.getTotalRequest()==null){
            throw new BusinessException(ExceptionMessage.TOTAL_REQUEST_CANNOT_BE_NULL);
        }

        if(httpRequest.getEndPoint()==null){
            throw new BusinessException(ExceptionMessage.END_POINT_OF_CANNOT_BE_NULL);
        }

    }

    public static HttpMethod validateAndGiveHttpType(String httpRequestType){

        if("POST".equalsIgnoreCase(httpRequestType))
        {
            return HttpMethod.POST;
        }else if("PUT".equalsIgnoreCase(httpRequestType)){
            return HttpMethod.PUT;
        }else if("PATCH".equalsIgnoreCase(httpRequestType)){
            return HttpMethod.PATCH;
        }else{
            throw new BusinessException(ExceptionMessage.UNKNOWN_HTTP_REQUEST_TYPE);
        }
    }
}
