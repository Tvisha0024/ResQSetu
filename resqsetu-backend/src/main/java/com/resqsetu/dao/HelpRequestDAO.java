
package com.resqsetu.dao;

import com.resqsetu.model.HelpRequest;
import org.springframework.stereotype.Repository;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.LinkedHashMap;

@Repository
public class HelpRequestDAO {

    private final DataSource dataSource;

    public HelpRequestDAO(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public int saveHelpRequest(HelpRequest request) throws Exception {

        String sql = """
            INSERT INTO help_requests
            (user_id, disaster_type, description, location, urgency)
            VALUES (?, ?, ?, ?, ?)
            """;

        String description =
                "Name: " + request.getFullName() +
                "\nPhone: " + request.getPhone() +
                "\nCity: " + request.getCity() +
                "\nHelp Required: " + request.getHelpRequired() +
                "\nDetails: " + request.getDetails();

        try (Connection con = dataSource.getConnection();
             PreparedStatement ps = con.prepareStatement(
                     sql, PreparedStatement.RETURN_GENERATED_KEYS)) {

            if (request.getUserId() == null) {
                ps.setNull(1, java.sql.Types.INTEGER);
            } else {
                ps.setInt(1, request.getUserId());
            }

            ps.setString(2, request.getDisasterType());
            ps.setString(3, description);
            ps.setString(4, request.getLocation());
            ps.setString(5, request.getUrgencyLevel());

            ps.executeUpdate();

            try (ResultSet rs = ps.getGeneratedKeys()) {
                if (rs.next()) {
                    return rs.getInt(1);
                }
            }
        }

        return -1;
    }
    public List<Map<String, Object>> getAllHelpRequests() throws Exception {

    List<Map<String, Object>> requests = new ArrayList<>();

    String sql = """
        SELECT request_id, user_id, disaster_type,
               description, location, urgency,
               status, created_at
        FROM help_requests
        ORDER BY created_at DESC
        """;

    try (Connection con = dataSource.getConnection();
         PreparedStatement ps = con.prepareStatement(sql);
         ResultSet rs = ps.executeQuery()) {

        while (rs.next()) {

            Map<String, Object> request = new LinkedHashMap<>();

            request.put("requestId", rs.getInt("request_id"));
            request.put("userId", rs.getObject("user_id"));
            request.put("disasterType", rs.getString("disaster_type"));
            request.put("description", rs.getString("description"));
            request.put("location", rs.getString("location"));
            request.put("urgency", rs.getString("urgency"));
            request.put("status", rs.getString("status"));
            request.put("createdAt", rs.getTimestamp("created_at"));

            requests.add(request);
        }
    }

    return requests;
}
public int updateHelpRequestStatus(int requestId, String status)
        throws Exception {

    String sql = """
        UPDATE help_requests
        SET status = ?
        WHERE request_id = ?
        """;

    try (Connection con = dataSource.getConnection();
         PreparedStatement ps = con.prepareStatement(sql)) {

        ps.setString(1, status);
        ps.setInt(2, requestId);

        return ps.executeUpdate();
    }
}
public int deleteHelpRequest(int requestId) throws Exception {

    String sql = """
        DELETE FROM help_requests
        WHERE request_id = ?
        """;

    try (Connection con = dataSource.getConnection();
         PreparedStatement ps = con.prepareStatement(sql)) {

        ps.setInt(1, requestId);

        return ps.executeUpdate();
    }
}
}
