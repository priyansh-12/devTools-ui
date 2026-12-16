package com.devtools.devtoolsservice.service.impl;

import com.devtools.devtoolsapi.wrapper.ProjectCreateWrapper;
import com.devtools.devtoolsapi.wrapper.ProjectListDto;
import com.devtools.devtoolsservice.exception.BusinessException;
import com.devtools.devtoolsapi.model.Project;
import com.devtools.devtoolsapi.model.Users;
import com.devtools.devtoolsservice.helpers.ProjectHelper;
import com.devtools.devtoolsservice.repository.ProjectRepository;
import com.devtools.devtoolsservice.service.ProjectService;
import com.devtools.devtoolsservice.service.UserService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProjectServiceImpl implements ProjectService {


    private static final Logger log =
            LogManager.getLogger(ProjectServiceImpl.class);

    @Autowired
    private UserService userService;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    ProjectHelper projectHelper;

    @Override
    public String initateProject(ProjectCreateWrapper projectCreateWrapper){
        log.info("Inside method initiate Project ");
        try{
             Users user =  getUser(projectCreateWrapper.getUser());
            Project project = projectHelper.createProjectObject(user,projectCreateWrapper);
            log.info("Project Object Created now going to save that");
            projectRepository.save(project);
    return "Success";
        }catch(BusinessException be){
            log.error("Business Exception Caught :{} :{} ", be.getMessage(),be.getStackTrace());
            throw new BusinessException(be.getMessage());
        }
        catch(Exception e){
            log.error("Inside method unknown Exception occured :{} :{} ",e.getMessage(),e.getStackTrace());
            return e.getMessage();
        }
    }

    private Users getUser(Integer userId){
        log.info("Inside method for Validating and get User");
          Users user =  userService.findById(userId);
          if(user==null)
          {
              throw new BusinessException("User Not Available");
          }

          return user;
    }

    @Override
    public List<ProjectListDto> getProjectByUserId(Integer userId){
        log.info("Inside method getProject By User Id :{} ",userId);
        try{
            List<Project> projects = projectRepository.getProjectsByUserId(userId);
            log.info("Recevied the Projects :{} ",projects.size());
            List<ProjectListDto> projectListDtoList = new ArrayList<>();
            for(Project project : projects){
                ProjectListDto projectListDto = new ProjectListDto();
                projectListDto.setId(project.getId());
                projectListDto.setProjectDescription(project.getDescription());
                projectListDto.setProjectName(project.getProjectName());

                projectListDtoList.add(projectListDto);
            }

        return projectListDtoList;
        } catch (Exception e) {
            log.error("Inside method getProjectBy User ID :{} :{} ",e.getMessage(),e.getStackTrace());
            throw new BusinessException("Unable to fetch Project List");
        }
    }
}
