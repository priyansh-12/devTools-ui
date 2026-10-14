package com.devtools.devtoolsservice.helpers;

import com.devtools.devtoolsapi.wrapper.UserCreateWrapper;
import com.devtools.devtoolsapi.model.Users;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Component;


@Component
public class UserHelper {
    private static final Logger log =
            LogManager.getLogger(UserHelper.class);

    public Users createUserObject(UserCreateWrapper userCreateWrapper) {
        Users user = new  Users();
        user.setEmail(userCreateWrapper.getEmail());
        user.setFullName(userCreateWrapper.getFullName());
        user.setPassword(userCreateWrapper.getPassword());
        user.setUsername(userCreateWrapper.getPassword());
        return user;
    }
}
