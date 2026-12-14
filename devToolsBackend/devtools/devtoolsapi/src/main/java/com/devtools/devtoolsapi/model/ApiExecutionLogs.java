package com.devtools.devtoolsapi.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;

@Entity
@Table(name = "API_EXECUTION_LOGS")
@Data
public class ApiExecutionLogs {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "STARTING_TIME")
    private Long startingTime;

    @ManyToOne
    @JoinColumn(name = "HTTP_REQUEST_LOG_ID")
    private ApiExecutionIntegrationLog httpRequestIntegrationLogId;

    @Column(name = "STATUS")
    private Status status;

    @Column(name = "API_RESPONSE")
    private String apiResponse;

    @Column(name = "STATUS_CODE")
    private Integer statusCode;

    public enum  Status{
        IN_PROGRESS,COMPLETED,FAILED
    }
}
