package com.devtools.devtoolsservice.service.impl;

import com.devtools.devtoolsapi.model.HttpRequest;
import com.devtools.devtoolsservice.repository.HttpRequestRepository;
import com.devtools.devtoolsservice.service.HttpRequestService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class HttpRequestServiceImpl implements HttpRequestService {

    @Autowired
    HttpRequestRepository httpRequestRepository;

    private static final Logger log =
            LogManager.getLogger(HttpRequestServiceImpl.class);


    @Override
    public HttpRequest createHttpRequest(HttpRequest httpRequest) {
        log.info("Inside method Create Http Request For saving the Http Request");
        return httpRequestRepository.save(httpRequest);
    }
}
