package com.devtools.devtoolsapi.wrapper;

import lombok.Data;

@Data
public class HttpRequestWrapper {

    private Integer statusCode;

    private String response;

    public HttpRequestWrapper(String response, Integer statusCode) {
        this.response = response;
        this.statusCode = statusCode;
    }
}
