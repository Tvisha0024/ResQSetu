
package com.resqsetu.service;

import com.resqsetu.dao.HelpRequestDAO;
import com.resqsetu.model.HelpRequest;

import java.util.List;
import java.util.Map;
import com.resqsetu.priority.EmergencyRequestPriorityQueue;

import org.springframework.stereotype.Service;

@Service
public class HelpRequestService {

   private final HelpRequestDAO helpRequestDAO;
private final EmergencyRequestPriorityQueue priorityQueue;

public HelpRequestService(
        HelpRequestDAO helpRequestDAO,
        EmergencyRequestPriorityQueue priorityQueue) {

    this.helpRequestDAO = helpRequestDAO;
    this.priorityQueue = priorityQueue;
}

public List<Map<String, Object>> getPrioritizedRequests()
        throws Exception {

    List<Map<String, Object>> requests =
            helpRequestDAO.getAllHelpRequests();

    return priorityQueue.prioritize(requests);
}

    public int submitHelpRequest(HelpRequest request) throws Exception {

        if (request.getFullName() == null ||
            request.getFullName().isBlank()) {
            throw new IllegalArgumentException("Name is required");
        }

        if (request.getPhone() == null ||
            request.getPhone().isBlank()) {
            throw new IllegalArgumentException("Phone number is required");
        }

        if (request.getCity() == null ||
            request.getCity().isBlank()) {
            throw new IllegalArgumentException("City is required");
        }

        if (request.getDisasterType() == null ||
            request.getDisasterType().isBlank()) {
            throw new IllegalArgumentException("Disaster type is required");
        }

        if (request.getLocation() == null ||
            request.getLocation().isBlank()) {
            throw new IllegalArgumentException("Location is required");
        }

        if (request.getUrgencyLevel() == null ||
            request.getUrgencyLevel().isBlank()) {
            request.setUrgencyLevel("MEDIUM");
        }

        if (!request.getUrgencyLevel().matches(
                "LOW|MEDIUM|HIGH|CRITICAL")) {
            throw new IllegalArgumentException("Invalid urgency level");
        }

        return helpRequestDAO.saveHelpRequest(request);
    }
    public List<Map<String, Object>> getAllHelpRequests() throws Exception {
    return helpRequestDAO.getAllHelpRequests();
}
public int updateHelpRequestStatus(int requestId, String status)
        throws Exception {

    if (!status.equals("PENDING")
            && !status.equals("IN_PROGRESS")
            && !status.equals("RESOLVED")) {
        throw new IllegalArgumentException("Invalid request status");
    }

    return helpRequestDAO.updateHelpRequestStatus(requestId, status);
}
public int deleteHelpRequest(int requestId) throws Exception {

    if (requestId <= 0) {
        throw new IllegalArgumentException("Invalid request ID");
    }

    return helpRequestDAO.deleteHelpRequest(requestId);
}
}
