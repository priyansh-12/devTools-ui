package com.devtools.devtoolsservice.repository;

import com.devtools.devtoolsapi.model.ApiExecutionLogs;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApiExecutionLogsRepository extends JpaRepository<ApiExecutionLogs,Integer> {
}
