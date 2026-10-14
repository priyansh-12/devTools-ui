package com.devtools.devtoolsservice.controller.impl;

import com.devtools.devtoolsapi.wrapper.UserCreateWrapper;
import com.devtools.devtoolsapi.model.Users;
import com.devtools.devtoolsservice.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;

import com.devtools.devtoolsapi.controller.UserController;
import com.devtools.devtoolsapi.wrapper.AuthenticateWrapper;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/users")
public class UserControllerImpl implements UserController{

	@Autowired
	UserService userService;
	
	public Users authenticateUser(AuthenticateWrapper authenticateWrapper) {
		return userService.authenticateUser(authenticateWrapper);
	}

	@Override
	public String createUser(UserCreateWrapper userCreateWrapper) {
		return userService.createUser(userCreateWrapper);
	}
}
