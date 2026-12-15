
package com.resqsetu.controller;

import com.resqsetu.model.HelpRequest;
import com.resqsetu.service.HelpRequestService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/help-requests")
@CrossOrigin(origins = "*")
public class HelpRequestController {

    private final HelpRequestService helpRequestService;

    public HelpRequestController(HelpRequestService helpRequestService) {
        this.helpRequestService = helpRequestService;
    }

    @PostMapping
    public ResponseEntity<?> submitHelpRequest(
            @RequestBody HelpRequest request) {

        try {
            // Convert form urgency into database enum values
            String urgency = request.getUrgencyLevel();

            if (urgency != null) {
                if (urgency.startsWith("Critical")) {
                    request.setUrgencyLevel("CRITICAL");
                } else if (urgency.startsWith("Urgent")) {
                    request.setUrgencyLevel("HIGH");
                } else if (urgency.startsWith("Non-urgent")) {
                    request.setUrgencyLevel("LOW");
                }
            }

            int requestId =
                    helpRequestService.submitHelpRequest(request);

            if (requestId > 0) {
                return ResponseEntity.status(HttpStatus.CREATED)
                        .body(Map.of(
                                "message", "Emergency request submitted successfully",
                                "requestId", requestId
                        ));
            }

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Request submission failed"));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Unable to submit emergency request"));
        }
    }
    @GetMapping
public ResponseEntity<?> getAllHelpRequests() {
    try {
        List<Map<String, Object>> requests =
                helpRequestService.getAllHelpRequests();

        return ResponseEntity.ok(requests);

    } catch (Exception e) {
        return ResponseEntity.internalServerError()
                .body(Map.of("message", e.getMessage()));
    }
}
@PutMapping("/{requestId}/status")
public ResponseEntity<?> updateHelpRequestStatus(
        @PathVariable int requestId,
        @RequestBody Map<String, String> body) {

    try {
        String status = body.get("status");

        int updated = helpRequestService.updateHelpRequestStatus(
                requestId, status);

        if (updated == 0) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                Map.of("message", "Request status updated successfully!")
        );

    } catch (Exception e) {
        return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
    }
}
@DeleteMapping("/{requestId}")
public ResponseEntity<?> deleteHelpRequest(
        @PathVariable int requestId) {

    try {
        int deleted = helpRequestService.deleteHelpRequest(requestId);

        if (deleted == 0) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                Map.of("message", "Help request deleted successfully!")
        );

    } catch (Exception e) {
        return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
    }
}

@GetMapping("/priority")
public ResponseEntity<?> getPrioritizedRequests() {

    try {
        List<Map<String, Object>> requests =
                helpRequestService.getPrioritizedRequests();

        return ResponseEntity.ok(requests);

    } catch (Exception e) {
        return ResponseEntity.internalServerError()
                .body(Map.of(
                    "message",
                    "Unable to retrieve prioritized requests"
                ));
    }
}


}
