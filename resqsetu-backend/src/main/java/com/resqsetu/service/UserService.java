
package com.resqsetu.service;

import com.resqsetu.dao.UserDAO;
import com.resqsetu.model.User;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserDAO userDAO;

    public UserService(UserDAO userDAO) {
        this.userDAO = userDAO;
    }

    public int registerUser(User user) throws Exception {

        // Basic validation
        if (user.getFullName() == null ||
            user.getFullName().isBlank()) {
            throw new IllegalArgumentException("Name is required");
        }

        if (user.getEmail() == null ||
            user.getEmail().isBlank()) {
            throw new IllegalArgumentException("Email is required");
        }

        if (user.getPassword() == null ||
            user.getPassword().length() < 8) {
            throw new IllegalArgumentException(
                "Password must contain at least 8 characters"
            );
        }

        // Assign default role
        if (user.getRole() == null ||
            user.getRole().isBlank()) {
            user.setRole("USER");
        }

        return userDAO.registerUser(user);
    }


public User loginUser(String email, String password) throws Exception {

    if (email == null || email.isBlank()) {
        throw new IllegalArgumentException("Email is required");
    }

    if (password == null || password.isBlank()) {
        throw new IllegalArgumentException("Password is required");
    }

    // Find user using email
    User user = userDAO.findUserByEmail(email);

    if (user == null) {
        throw new IllegalArgumentException("Invalid email or password");
    }

    // Verify entered password with stored BCrypt hash
    boolean passwordMatches = userDAO.verifyPassword(
            password,
            user.getPassword()
    );

    if (!passwordMatches) {
        throw new IllegalArgumentException("Invalid email or password");
    }

    return user;
}





}
