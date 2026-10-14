package com.devtools.devtoolsservice.service;

import com.devtools.devtoolsapi.wrapper.ProjectCreateWrapper;
import com.devtools.devtoolsapi.wrapper.ProjectListDto;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.util.List;


@Component
public interface ProjectService {
    public String initateProject(ProjectCreateWrapper projectCreateWrapper);
    public List<ProjectListDto> getProjectByUserId(Integer userId);
}
