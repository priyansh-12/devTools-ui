package com.devtools.devtoolsapi.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.devtools.devtoolsapi.wrapper.AuthenticateWrapper;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")
public interface UserController {

	
	@PostMapping("authenticate-user")
	public String authenticateUser(AuthenticateWrapper authenticateWrapper) ;
}
