package com.devtools.devtoolsapi.wrapper;


import lombok.Data;

@Data
public class UserCreateWrapper {

    private String userName;

    private String password;

    private String email;

    private String fullName;


}
