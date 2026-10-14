package com.devtools.devtoolsservice.controller.impl;

import com.devtools.devtoolsapi.controller.ProjectController;
import com.devtools.devtoolsapi.wrapper.ProjectCreateWrapper;
import com.devtools.devtoolsapi.wrapper.ProjectListDto;
import com.devtools.devtoolsservice.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
@RestController
@RequestMapping("/projects")
public class ProjectControllerImpl implements ProjectController {

    @Autowired private ProjectService projectService;

    @Override
    public String initiateProject(ProjectCreateWrapper projectCreateWrapper) {
        return projectService.initateProject(projectCreateWrapper);
    }

    @Override
    public List<ProjectListDto> getProjectByUserId(Integer userId) {
        return projectService.getProjectByUserId(userId);
    }
}
