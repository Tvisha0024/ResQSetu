
package com.resqsetu;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.Statement;
import java.sql.ResultSet;

@Component
public class DatabaseConnectionTest implements CommandLineRunner {

    private final DataSource dataSource;

    public DatabaseConnectionTest(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @Override
    public void run(String... args) throws Exception {

        try (
            Connection con = dataSource.getConnection();
            Statement stmt = con.createStatement();
            ResultSet rs = stmt.executeQuery(
                "SELECT DATABASE(), VERSION()"
            )
        ) {
            if (rs.next()) {
                System.out.println("================================");
                System.out.println("MYSQL CONNECTION SUCCESSFUL!");
                System.out.println("Database: " + rs.getString(1));
                System.out.println("MySQL Version: " + rs.getString(2));
                System.out.println("================================");
            }
        }
    }
}


