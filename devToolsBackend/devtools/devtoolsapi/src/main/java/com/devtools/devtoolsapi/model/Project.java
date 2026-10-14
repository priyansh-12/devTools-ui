package com.devtools.devtoolsapi.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "PROJECT")
@Data
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "PROJECT_NAME")
    private String projectName;

    @ManyToOne
    @JoinColumn(name = "USER_ID")
    private Users user;

    @Column(name ="DESCRIPTION")
    private String description;

    @Column(name ="STATUS")
    private Status status;

    @Column(name="IS_DELETED")
    private Boolean isDeleted;

    enum Status{
        PENDING,
        COMPLETED,
        NOT_STARTED
    }
}
