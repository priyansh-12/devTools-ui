package com.devtools.devtoolsservice.service;

import com.devtools.devtoolsapi.wrapper.AuthenticateWrapper;
import com.devtools.devtoolsapi.wrapper.UserCreateWrapper;
import com.devtools.devtoolsapi.model.Users;
import org.springframework.stereotype.Component;

@Component
public interface UserService {

	public Users findById(Integer userId);

	Users authenticateUser(AuthenticateWrapper authenticateuser);

	public String createUser(UserCreateWrapper userCreateWrapper);
}
