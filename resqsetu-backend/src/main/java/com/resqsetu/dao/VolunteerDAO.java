
package com.resqsetu.dao;

import com.resqsetu.model.Volunteer;
import org.springframework.stereotype.Repository;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Types;
import java.util.ArrayList;
import java.util.List;

@Repository
public class VolunteerDAO {

    private final DataSource dataSource;

    public VolunteerDAO(DataSource dataSource) {
        this.dataSource = dataSource;
    }

   public int registerVolunteer(Volunteer volunteer) throws Exception {

    String sql = """
        INSERT INTO volunteers
        (user_id, skills, availability, location, aadhaar_verification_status)
        VALUES (?, ?, ?, ?, ?)
        """;

    String volunteerLocation =
            "Name: " + volunteer.getName() +
            "\nAge: " + volunteer.getAge() +
            "\nPhone: " + volunteer.getPhone() +
            "\nEmail: " + volunteer.getEmail() +
            "\nAddress: " + volunteer.getAddress() +
            "\nCity: " + volunteer.getCity();

    try (Connection con = dataSource.getConnection();
         PreparedStatement ps = con.prepareStatement(
                 sql, PreparedStatement.RETURN_GENERATED_KEYS)) {

        if (volunteer.getUserId() == null) {
            ps.setNull(1, Types.INTEGER);
        } else {
            ps.setInt(1, volunteer.getUserId());
        }

        ps.setString(2, volunteer.getTerrain());
        ps.setString(3, "Available for disaster relief");
        ps.setString(4, volunteerLocation);
        ps.setString(5, "NOT_STARTED");

        ps.executeUpdate();

        try (ResultSet rs = ps.getGeneratedKeys()) {
            if (rs.next()) {
                return rs.getInt(1);
            }
        }
    }

    return -1;
}

public boolean updateAadhaarVerificationStatus(
        int volunteerId, String status) throws Exception {

    String sql = """
        UPDATE volunteers
        SET aadhaar_verification_status = ?
        WHERE volunteer_id = ?
        """;

    try (Connection con = dataSource.getConnection();
         PreparedStatement ps = con.prepareStatement(sql)) {

        ps.setString(1, status);
        ps.setInt(2, volunteerId);

        return ps.executeUpdate() == 1;
    }
}

public List<Volunteer> getApprovedVolunteers() throws Exception {

  String sql = """
    SELECT volunteer_id, user_id, skills, availability,
           location, aadhaar_verification_status
    FROM volunteers
    WHERE approval_status = 'APPROVED'
    """;

    List<Volunteer> volunteers = new ArrayList<>();

    try (Connection con = dataSource.getConnection();
         PreparedStatement ps = con.prepareStatement(sql);
         ResultSet rs = ps.executeQuery()) {

        while (rs.next()) {

            Volunteer volunteer = new Volunteer();

            volunteer.setVolunteerId(rs.getInt("volunteer_id"));

            int userId = rs.getInt("user_id");
            volunteer.setUserId(rs.wasNull() ? null : userId);

            volunteer.setTerrain(rs.getString("skills"));
            volunteer.setAadhaarVerificationStatus(
    rs.getString("aadhaar_verification_status")
);

            String location = rs.getString("location");

        volunteer.setName(extractDetail(location, "Name:"));
volunteer.setCity(extractDetail(location, "City:"));
volunteer.setAge(parseAge(extractDetail(location, "Age:")));

volunteer.setPhone(extractDetail(location, "Phone:"));
volunteer.setEmail(extractDetail(location, "Email:"));
volunteer.setAddress(extractDetail(location, "Address:"));
            volunteers.add(volunteer);
        }
    }

    return volunteers;
}



private String extractDetail(String details, String key) {
    if (details == null) return "";

    String[] parts = details.split("\\s+");

    for (int i = 0; i < parts.length; i++) {
        if (parts[i].equalsIgnoreCase(key)) {
            StringBuilder value = new StringBuilder();

            for (int j = i + 1; j < parts.length; j++) {
                if (parts[j].matches(
                    "Name:|Age:|Phone:|Email:|Address:|City:")) {
                    break;
                }

                if (value.length() > 0) {
                    value.append(" ");
                }

                value.append(parts[j]);
            }

            return value.toString().trim();
        }
    }

    return "";
}

private int parseAge(String age) {
    try {
        return Integer.parseInt(age.trim());
    } catch (NumberFormatException e) {
        return 0;
    }
}



}

