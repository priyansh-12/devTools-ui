package com.devtools.devtoolsapi.model;


import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "HTTP_REQUEST_INTEGRATION_LOG")
@Data
public class HttpRequestIntegrationLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name="HTTP_REQUEST_ID")
    private Integer httpRequestId;

    @Column(name="STATUS_CODE")
    private Integer statusCode;

    @Column(name="RESPONSE")
    private Integer response;

    @Column(name="EXECUTION_TIME")
    private Double executionTime;

}
