package com.devtools.devtoolsservice.repository;

import com.devtools.devtoolsapi.model.HttpRequest;
import com.devtools.devtoolsapi.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HttpRequestRepository extends JpaRepository<HttpRequest,Integer> {
}
