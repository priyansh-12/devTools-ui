package com.devtools.devtoolsapi.model;


import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "HTTP_REQUEST_INTEGRATION_LOG")
@Data
public class ApiExecutionIntegrationLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name="HTTP_REQUEST_ID")
    private HttpRequest httpRequest;

    @Column(name="STATUS_CODE")
    private Integer statusCode;

    @Column(name="RESPONSE")
    private Integer response;

    @Column(name="EXECUTION_TIME")
    private Double executionTime;

    @Column(name="STATUS")
    private String status;

}
