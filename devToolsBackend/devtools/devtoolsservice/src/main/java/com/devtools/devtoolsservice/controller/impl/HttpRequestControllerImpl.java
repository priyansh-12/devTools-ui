package com.devtools.devtoolsservice.controller.impl;

import com.devtools.devtoolsapi.controller.HttpRequestController;
import com.devtools.devtoolsapi.model.HttpRequest;
import com.devtools.devtoolsservice.service.HttpRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/http-request")
public class HttpRequestControllerImpl implements HttpRequestController {

    @Autowired
    HttpRequestService httpRequestService;

    @Override
    public HttpRequest createHttpRequest(HttpRequest httpRequest) {
        return httpRequestService.createHttpRequest(httpRequest);
    }

    @Override
    public String startApiExecution(Integer httpRequestId) {
        return httpRequestService.startApiExecution(httpRequestId);
    }
}
