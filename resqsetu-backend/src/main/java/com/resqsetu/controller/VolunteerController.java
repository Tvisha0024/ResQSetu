
package com.resqsetu.controller;

import com.resqsetu.model.Volunteer;
import com.resqsetu.service.VolunteerService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/volunteers")
@CrossOrigin(origins = "*")
public class VolunteerController {

    private final VolunteerService volunteerService;

    public VolunteerController(VolunteerService volunteerService) {
        this.volunteerService = volunteerService;
    }

    // Register volunteer
    @PostMapping("/register")
    public ResponseEntity<?> registerVolunteer(
            @RequestBody Volunteer volunteer) {

        try {
            int volunteerId =
                    volunteerService.registerVolunteer(volunteer);

            if (volunteerId > 0) {
                return ResponseEntity.status(HttpStatus.CREATED)
                        .body(Map.of(
                                "message", "Volunteer registration successful",
                                "volunteerId", volunteerId
                        ));
            }

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Volunteer registration failed"));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Unable to register volunteer"));
        }
    }

    // Generate simulated OTP
    @PostMapping("/{id}/aadhaar/demo-otp")
    public ResponseEntity<?> generateDemoOtp(@PathVariable int id) {

        try {
            String otp = volunteerService.generateDemoOtp(id);

            return ResponseEntity.ok(Map.of(
                    "message", "Demo OTP generated successfully",
                    "demoOtp", otp
            ));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Unable to generate demo OTP"));
        }
    }

    // Verify simulated OTP
    @PostMapping("/{id}/aadhaar/verify-demo-otp")
    public ResponseEntity<?> verifyDemoOtp(
            @PathVariable int id,
            @RequestBody Map<String, String> request) {

        try {
            String enteredOtp = request.get("otp");

            boolean verified =
                    volunteerService.verifyDemoOtp(id, enteredOtp);

            if (verified) {
                return ResponseEntity.ok(Map.of(
                        "message", "Demo OTP verified successfully",
                        "verificationStatus", "DEMO_VERIFIED"
                ));
            }

            return ResponseEntity.badRequest()
                    .body(Map.of("message", "OTP verification failed"));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Unable to verify OTP"));
        }
    }

    // Smart Volunteer Matching
    @GetMapping("/match")
    public ResponseEntity<?> findMatchingVolunteers(
            @RequestParam String city,
            @RequestParam(required = false) String terrain) {

        try {
            List<Volunteer> matches =
                    volunteerService.findMatchingVolunteers(city, terrain);

            return ResponseEntity.ok(matches);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message",
                            "Unable to find matching volunteers"));
        }
    }
}
