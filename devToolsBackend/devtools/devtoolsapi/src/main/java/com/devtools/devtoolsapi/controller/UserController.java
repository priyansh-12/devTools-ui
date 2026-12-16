package com.devtools.devtoolsapi.controller;

import com.devtools.devtoolsapi.model.Users;
import com.devtools.devtoolsapi.wrapper.UserCreateWrapper;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import com.devtools.devtoolsapi.wrapper.AuthenticateWrapper;

@RequestMapping("/users")
@CrossOrigin(origins = "*")
public interface UserController {

	
	@PostMapping(value = "authenticate-user" , produces =  MediaType.APPLICATION_JSON_VALUE)
	public Users authenticateUser(@RequestBody AuthenticateWrapper authenticateWrapper) ;

	@PostMapping(path = "create-user")
	public String createUser(@RequestBody UserCreateWrapper userCreateWrapper);
}
