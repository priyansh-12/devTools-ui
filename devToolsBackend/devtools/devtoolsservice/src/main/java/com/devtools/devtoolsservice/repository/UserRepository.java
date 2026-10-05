package com.devtools.devtoolsservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.devtools.devtoolsservice.model.Users;

public interface UserRepository extends JpaRepository<Users, Integer> {

	@Query(value="SELECT * FROM users where password=:password AND email=:email",nativeQuery=true)
	Users findByPasswordAndEmail(@Param("password")String password , @Param("email")String email);
}
