package com.devtools.devtoolsapi.controller;

import com.devtools.devtoolsapi.model.HttpRequest;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@RequestMapping("/http-request")
@CrossOrigin(origins = "*")
public interface HttpRequestController {

    @PostMapping(produces =  MediaType.APPLICATION_JSON_VALUE)
    public HttpRequest createHttpRequest(HttpRequest httpRequest);

}
