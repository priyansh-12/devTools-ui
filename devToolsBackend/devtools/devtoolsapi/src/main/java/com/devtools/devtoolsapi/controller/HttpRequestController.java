package com.devtools.devtoolsapi.controller;

import com.devtools.devtoolsapi.model.HttpRequest;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

@RequestMapping("/http-request")
@CrossOrigin(origins = "*")
public interface HttpRequestController {

    @PostMapping(produces =  MediaType.APPLICATION_JSON_VALUE)
    public HttpRequest createHttpRequest(@RequestBody HttpRequest httpRequest);

    @PatchMapping( path = "/execute-api/{httpRequestId}",produces =  MediaType.APPLICATION_JSON_VALUE)
    public String startApiExecution(@PathVariable("httpRequestId") Integer httpRequestId);
}
