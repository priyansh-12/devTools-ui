package com.devtools.devtoolsservice.service.impl;

import com.devtools.devtoolsapi.wrapper.AuthenticateWrapper;
import com.devtools.devtoolsapi.wrapper.UserCreateWrapper;
import com.devtools.devtoolsservice.exception.BusinessException;
import com.devtools.devtoolsservice.helpers.UserHelper;
import com.devtools.devtoolsapi.model.Users;
import com.devtools.devtoolsservice.repository.UserRepository;
import com.devtools.devtoolsservice.service.UserService;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

	private static final Logger log =
	        LogManager.getLogger(UserServiceImpl.class);


    @Autowired UserRepository userRepository;

	@Autowired UserHelper  userHelper;
	
	@Override
	public Users authenticateUser(AuthenticateWrapper authenticateuser)
	{
		log.info("Inside method for authenticating the User :{} ",authenticateuser.getEmail());
		Users users = userRepository.findByPasswordAndEmail(authenticateuser.getPassword(),authenticateuser.getEmail());
		if(users == null) {
			log.error("Received null from given Email and password");
			throw new BusinessException("User not Available");
		}
		return users;
	}


	@Override
	public String createUser(UserCreateWrapper userCreateWrapper)
	{
		log.info("Inside method for Creating the User");
		java.util.List<Users> users = userRepository.getUsersByEmailOrUsername(userCreateWrapper.getEmail(),userCreateWrapper.getUserName());
		if(users!=null && !users.isEmpty()){
			log.debug("Found :{}  user with current Username or Email ",users.size());
			throw new BusinessException("User with this Username or Email is created already");
		}

		log.info("Validated the User now going to create the User");

		Users user = userHelper.createUserObject(userCreateWrapper);
		log.info("User Object Created ");

		userRepository.save(user);
		log.info("User created successfully");

		return "SUCCESS";
	}

	@Override
	public Users findById(Integer userId){
		log.info("Inside Find By Id Method for finding the user with Id :{} ",userId);
		return userRepository.findUsersById(userId);
	}

}
