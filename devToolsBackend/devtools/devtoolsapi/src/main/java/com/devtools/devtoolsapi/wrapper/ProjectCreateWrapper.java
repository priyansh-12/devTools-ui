package com.devtools.devtoolsapi.wrapper;


import lombok.Data;

@Data
public class ProjectCreateWrapper {

    private Integer user;

    private String projectName;

    private String description;

}
