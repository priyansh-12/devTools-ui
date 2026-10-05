package com.devtools.devtoolsservice.service.impl;

import com.devtools.devtoolsapi.wrapper.AuthenticateWrapper;
import com.devtools.devtoolsservice.model.Users;
import com.devtools.devtoolsservice.repository.UserRepository;
import com.devtools.devtoolsservice.service.UserService;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import org.springframework.beans.factory.annotation.Autowired;

public class UserServiceImpl implements UserService {

	private static final Logger log =
	        LogManager.getLogger(UserServiceImpl.class);


    @Autowired UserRepository userRepository;
	
	@Override
	public String authenticateUser(AuthenticateWrapper authenticateuser)
	{
		log.info("Inside method for authenticating the User");
		Users users = userRepository.findByPasswordAndEmail(authenticateuser.getEmail(), authenticateuser.getPassword());
		if(users == null) {
			log.error("Received null from given Email and password");
			throw new RuntimeException("User not Available");
		}
		return "Success";
	}
	
}
