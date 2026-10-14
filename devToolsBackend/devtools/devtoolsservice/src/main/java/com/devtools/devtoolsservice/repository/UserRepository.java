package com.devtools.devtoolsservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.devtools.devtoolsapi.model.Users;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<Users, Integer> {

	@Query(value="SELECT * FROM USERS where password=:password AND email=:email",nativeQuery=true)
	Users findByPasswordAndEmail(@Param("password")String password , @Param("email")String email);

	List<Users> getUsersByEmailOrUsername(String email, String username);

	@Query("SELECT u FROM Users u WHERE u.id=:id ")
	Users findUsersById(Integer id);
}
