package com.otrujjah.perfumestore;

import com.otrujjah.perfumestore.model.User;
import com.otrujjah.perfumestore.model.Role;
import com.otrujjah.perfumestore.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check if admin user already exists
        if (!userRepository.existsByEmail("ad9002500@gmail.com")) {
            // Create admin user
            User adminUser = new User();
            adminUser.setUsername("admin");
            adminUser.setEmail("ad9002500@gmail.com");
            adminUser.setPassword(passwordEncoder.encode("As120340560"));
            adminUser.setRole(Role.ADMIN);
            
            userRepository.save(adminUser);
            System.out.println("Admin user created successfully!");
        } else {
            System.out.println("Admin user already exists.");
        }
    }
}