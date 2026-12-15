
package com.resqsetu.model;

public class Volunteer {

    private int volunteerId;
    private Integer userId;
    private String name;
    private int age;
    private String phone;
    private String email;
    private String address;
    private String city;
    private String terrain;
    private String aadhaarVerificationStatus = "NOT_STARTED";

    public Volunteer() {}

    public int getVolunteerId() {
        return volunteerId;
    }

    public void setVolunteerId(int volunteerId) {
        this.volunteerId = volunteerId;
    }

    public Integer getUserId() {
        return userId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getTerrain() {
        return terrain;
    }

    public void setTerrain(String terrain) {
        this.terrain = terrain;
    }

    public String getAadhaarVerificationStatus() {
        return aadhaarVerificationStatus;
    }

    public void setAadhaarVerificationStatus(String aadhaarVerificationStatus) {
        this.aadhaarVerificationStatus = aadhaarVerificationStatus;
    }
}
