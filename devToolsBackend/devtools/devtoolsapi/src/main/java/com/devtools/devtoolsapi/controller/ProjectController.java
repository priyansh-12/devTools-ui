package com.devtools.devtoolsapi.controller;

import com.devtools.devtoolsapi.wrapper.ProjectCreateWrapper;
import com.devtools.devtoolsapi.wrapper.ProjectListDto;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/projects")
@CrossOrigin(origins = "*")
public interface ProjectController
{

    @PostMapping(value = "initiate-project" , produces =  MediaType.APPLICATION_JSON_VALUE)
   public String initiateProject(@RequestBody  ProjectCreateWrapper projectCreateWrapper);

    @GetMapping(value = "get-projects-by-userId", produces =MediaType.APPLICATION_JSON_VALUE)
    List<ProjectListDto> getProjectByUserId(@RequestParam("userId") Integer userId);
}


