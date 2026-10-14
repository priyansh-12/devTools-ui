package com.devtools.devtoolsservice.exception;

import lombok.Data;

@Data
public class ErrorResponse {

    private Integer errorCode;
    private String exceptionMessage;


    public ErrorResponse(String exceptionMessage, Integer errorCode) {
        this.exceptionMessage = exceptionMessage;
        this.errorCode = errorCode;
    }
}
