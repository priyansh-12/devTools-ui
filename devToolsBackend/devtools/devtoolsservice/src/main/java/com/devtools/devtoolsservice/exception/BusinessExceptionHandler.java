package com.devtools.devtoolsservice.exception;

import com.devtools.devtoolsservice.service.impl.UserServiceImpl;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class BusinessExceptionHandler {

    private static final Logger log =
            LogManager.getLogger(BusinessExceptionHandler.class);


    // Handle resource not found: HTTP 404
    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ErrorResponse> handleGeneralException(BusinessException businessException) {
    log.info("Inside Excception Handler with Exception :{}  ",businessException.getMessage());
        ErrorResponse error = new ErrorResponse(businessException.getMessage(),500
        );

        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(error);
    }

}
