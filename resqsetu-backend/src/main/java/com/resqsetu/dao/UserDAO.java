
package com.resqsetu.dao;

import com.resqsetu.model.User;
import org.springframework.stereotype.Repository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

@Repository
public class UserDAO {

    private final DataSource dataSource;
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public UserDAO(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    // Register a new user
    public int registerUser(User user) throws Exception {

        String sql = """
            INSERT INTO users
            (full_name, email, password, phone, role)
            VALUES (?, ?, ?, ?, ?)
            """;

        try (Connection con = dataSource.getConnection();
             PreparedStatement ps = con.prepareStatement(
                     sql, PreparedStatement.RETURN_GENERATED_KEYS)) {

            ps.setString(1, user.getFullName());
            ps.setString(2, user.getEmail());
            ps.setString(3,
                    passwordEncoder.encode(user.getPassword()));
            ps.setString(4, user.getPhone());
            ps.setString(5, user.getRole());

            ps.executeUpdate();

            try (ResultSet rs = ps.getGeneratedKeys()) {
                if (rs.next()) {
                    return rs.getInt(1);
                }
            }
        }

        return -1;
    }


// Find user by email for login
public User findUserByEmail(String email) throws Exception {

    String sql = """
        SELECT user_id, full_name, email, password, phone, role
        FROM users
        WHERE email = ?
        """;

    try (Connection con = dataSource.getConnection();
         PreparedStatement ps = con.prepareStatement(sql)) {

        ps.setString(1, email);

        try (ResultSet rs = ps.executeQuery()) {

            if (rs.next()) {

                User user = new User();

                user.setUserId(rs.getInt("user_id"));
                user.setFullName(rs.getString("full_name"));
                user.setEmail(rs.getString("email"));
                user.setPassword(rs.getString("password"));
                user.setPhone(rs.getString("phone"));
                user.setRole(rs.getString("role"));

                return user;
            }
        }
    }

    return null;
}

// Verify login password
public boolean verifyPassword(String enteredPassword, String storedPassword) {
    return passwordEncoder.matches(enteredPassword, storedPassword);
}



}
