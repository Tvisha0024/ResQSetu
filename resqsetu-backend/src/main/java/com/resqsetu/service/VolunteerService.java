
package com.resqsetu.service;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;
import java.util.Map;
import java.util.List;
import java.util.Comparator;
import java.util.stream.Collectors;

import com.resqsetu.dao.VolunteerDAO;
import com.resqsetu.model.Volunteer;
import org.springframework.stereotype.Service;

@Service
public class VolunteerService {

    private final VolunteerDAO volunteerDAO;
    private final SecureRandom random = new SecureRandom();

    private final Map<Integer, OtpRecord> otpStore =
            new ConcurrentHashMap<>();

    private static class OtpRecord {
        String otp;
        Instant expiry;

        OtpRecord(String otp, Instant expiry) {
            this.otp = otp;
            this.expiry = expiry;
        }
    }

    public VolunteerService(VolunteerDAO volunteerDAO) {
        this.volunteerDAO = volunteerDAO;
    }

    // Register a new volunteer
    public int registerVolunteer(Volunteer volunteer) throws Exception {

        if (volunteer.getName() == null ||
            volunteer.getName().isBlank()) {
            throw new IllegalArgumentException("Name is required");
        }

        if (volunteer.getAge() < 18) {
            throw new IllegalArgumentException(
                    "Volunteer must be at least 18 years old");
        }

        if (volunteer.getPhone() == null ||
            volunteer.getPhone().isBlank()) {
            throw new IllegalArgumentException("Phone number is required");
        }

        if (volunteer.getEmail() == null ||
            volunteer.getEmail().isBlank()) {
            throw new IllegalArgumentException("Email is required");
        }

        if (volunteer.getCity() == null ||
            volunteer.getCity().isBlank()) {
            throw new IllegalArgumentException("City is required");
        }

        if (volunteer.getTerrain() == null ||
            volunteer.getTerrain().isBlank()) {
            throw new IllegalArgumentException("Skills are required");
        }

        return volunteerDAO.registerVolunteer(volunteer);
    }

    // Generate a simulated OTP for project demonstration
    public String generateDemoOtp(int volunteerId) throws Exception {

        String otp = String.format("%06d",
                random.nextInt(1_000_000));

        boolean updated =
                volunteerDAO.updateAadhaarVerificationStatus(
                        volunteerId, "OTP_PENDING");

        if (!updated) {
            throw new IllegalArgumentException("Volunteer not found");
        }

        otpStore.put(
                volunteerId,
                new OtpRecord(otp, Instant.now().plusSeconds(300))
        );

        return otp;
    }

    // Verify the simulated OTP
    public boolean verifyDemoOtp(
            int volunteerId, String enteredOtp) throws Exception {

        if (enteredOtp == null || enteredOtp.isBlank()) {
            throw new IllegalArgumentException("OTP is required");
        }

        OtpRecord record = otpStore.get(volunteerId);

        if (record == null) {
            throw new IllegalArgumentException(
                    "Please request an OTP first");
        }

        if (Instant.now().isAfter(record.expiry)) {
            otpStore.remove(volunteerId);
            volunteerDAO.updateAadhaarVerificationStatus(
                    volunteerId, "FAILED");
            throw new IllegalArgumentException("OTP has expired");
        }

        if (!record.otp.equals(enteredOtp)) {
            throw new IllegalArgumentException("Invalid OTP");
        }

        boolean updated =
                volunteerDAO.updateAadhaarVerificationStatus(
                        volunteerId, "DEMO_VERIFIED");

        if (!updated) {
            throw new IllegalArgumentException("Volunteer not found");
        }

        otpStore.remove(volunteerId);

        return true;
    }

    // Smart Volunteer Matching
    public List<Volunteer> findMatchingVolunteers(
            String city, String terrain) throws Exception {

        if (city == null || city.isBlank()) {
            throw new IllegalArgumentException("City is required");
        }

        List<Volunteer> volunteers =
                volunteerDAO.getApprovedVolunteers();

        return volunteers.stream()

                .filter(v ->
                    (v.getCity() != null &&
                     v.getCity().equalsIgnoreCase(city))
                    ||
                    (terrain != null &&
                     v.getTerrain() != null &&
                     v.getTerrain().equalsIgnoreCase(terrain))
                )

                .sorted(
                    Comparator.comparingInt((Volunteer v) -> {
                        int score = 0;

                        if (v.getCity() != null &&
                            v.getCity().equalsIgnoreCase(city)) {
                            score += 2;
                        }

                        if (terrain != null &&
                            v.getTerrain() != null &&
                            v.getTerrain().equalsIgnoreCase(terrain)) {
                            score += 1;
                        }

                        return score;
                    }).reversed()

                    .thenComparing(
                        Volunteer::getName,
                        Comparator.nullsLast(
                                String::compareToIgnoreCase)
                    )
                )

                .collect(Collectors.toList());
    }
}
