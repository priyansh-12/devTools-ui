package com.devtools.devtoolsapi.model;


import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "TASK_EXECUTION_LOGS")
@Data
public class ThreadExecutionLogs {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "TASK_NAME")
    private String taskName;

    @Column(name = "STATUS")
    private TaskStatus status;

    @Column(name = "EXECUTION_TIME")
    private long executionTime;

    @Column(name = "FAILURE_REASON")
    private String failureReason;

    @Column(name = "THREAD_NUMBER")
    private String threadNumber;


    public enum TaskStatus{
        NOT_STARTED,IN_PROGRESS,COMPLETED,FAILED
    }
}
