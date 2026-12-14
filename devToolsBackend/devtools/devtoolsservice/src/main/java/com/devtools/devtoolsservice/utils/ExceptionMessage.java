package com.devtools.devtoolsservice.utils;

import org.springframework.stereotype.Component;

@Component
public class ExceptionMessage {

    public static final String TOTAL_REQUEST_CANNOT_BE_NULL="Total Number of Request cannot be null";
    public static final String END_POINT_OF_CANNOT_BE_NULL="End Point of Http Request Cannot be null";
    public static final String UNKNOWN_HTTP_REQUEST_TYPE = "Unknown Http Request Type";
}
