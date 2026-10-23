package com.devtools.devtoolsservice.helpers;

import com.devtools.devtoolsapi.model.Project;
import com.devtools.devtoolsapi.model.Users;
import com.devtools.devtoolsapi.wrapper.ProjectCreateWrapper;
import com.devtools.devtoolsservice.service.impl.UserServiceImpl;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Component;

@Component
public class ProjectHelper {

    private static final Logger log =
            LogManager.getLogger(ProjectHelper.class);

    public Project createProjectObject(Users user , ProjectCreateWrapper projectCreateWrapper){
        log.info("Inside method create project Object for creating the Project object ");
        Project project = new Project();
        project.setUser(user);
        project.setProjectName(projectCreateWrapper.getProjectName());
        project.setDescription(projectCreateWrapper.getDescription());
        log.info("Created the Project Object");
        return project;
    }
}
