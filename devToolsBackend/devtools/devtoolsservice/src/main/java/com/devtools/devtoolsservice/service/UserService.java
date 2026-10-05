package com.devtools.devtoolsservice.service;

import com.devtools.devtoolsapi.wrapper.AuthenticateWrapper;

public interface UserService {

	
	String authenticateUser(AuthenticateWrapper authenticateuser);
}
