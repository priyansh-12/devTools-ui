package com.devtools.devtoolsservice.service;

import com.devtools.devtoolsapi.model.HttpRequest;
import org.springframework.stereotype.Component;

@Component
public interface HttpRequestService {

    public HttpRequest createHttpRequest(HttpRequest httpRequest);

    public String startApiExecution(Integer httpRequestId);
}
