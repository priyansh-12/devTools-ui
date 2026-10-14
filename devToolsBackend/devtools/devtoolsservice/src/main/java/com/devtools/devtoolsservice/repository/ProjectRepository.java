package com.devtools.devtoolsservice.repository;

import com.devtools.devtoolsapi.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectRepository extends JpaRepository<Project,Integer>{

    List<Project> getProjectsByUserId(Integer userId);
}
