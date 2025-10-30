package com.otrujjah.perfumestore.repository;

import com.otrujjah.perfumestore.model.User;
import com.otrujjah.perfumestore.model.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
  Optional<User> findByUsername(String username);
  Optional<User> findByEmail(String email);
  Optional<User> findByUsernameOrEmail(String username, String email);
  Boolean existsByUsername(String username);
  Boolean existsByEmail(String email);
  List<User> findByRole(Role role);
}