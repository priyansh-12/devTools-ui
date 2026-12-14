package com.devtools.devtoolsservice.repository;

import com.devtools.devtoolsapi.model.ApiExecutionIntegrationLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HttpRequestIntegrationLogRepository extends JpaRepository<ApiExecutionIntegrationLog,Integer> {
}
