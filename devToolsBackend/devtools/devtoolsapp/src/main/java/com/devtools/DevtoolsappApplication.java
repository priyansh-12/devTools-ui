package com.devtools;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;


@SpringBootApplication(scanBasePackages = "com.devtools")
@EntityScan(basePackages = "com.devtools")

public class DevtoolsappApplication {

	public static void main(String[] args) {
		SpringApplication.run(DevtoolsappApplication.class, args);
	}

}
