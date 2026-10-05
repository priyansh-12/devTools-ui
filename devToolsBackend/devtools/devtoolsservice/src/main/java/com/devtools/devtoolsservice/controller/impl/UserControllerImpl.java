package com.devtools.devtoolsservice.controller.impl;

import org.springframework.beans.factory.annotation.Autowired;

import com.devtools.devtoolsapi.controller.UserController;
import com.devtools.devtoolsapi.wrapper.AuthenticateWrapper;
import com.devtools.devtoolsservice.service.UserService;

public class UserControllerImpl implements UserController{

	@Autowired UserService userService;
	
	public String authenticateUser(AuthenticateWrapper authenticateWrapper) {
		return userService.authenticateUser(authenticateWrapper);
	}
}
