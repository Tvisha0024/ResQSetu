
package com.resqsetu.priority;

import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;

import org.springframework.stereotype.Component;

@Component
public class EmergencyRequestPriorityQueue {

    private int getUrgencyRank(Map<String, Object> request) {

        String urgency = String.valueOf(
            request.get("urgency")
        ).toUpperCase();

        switch (urgency) {
            case "CRITICAL":
                return 1;
            case "HIGH":
                return 2;
            case "MEDIUM":
                return 3;
            case "LOW":
                return 4;
            default:
                return 5;
        }
    }

    public List<Map<String, Object>> prioritize(
            List<Map<String, Object>> requests) {

       
Comparator<Map<String, Object>> comparator =
    Comparator
        .comparingInt(this::getUrgencyRank)
        .thenComparing(
            request -> (Timestamp) request.get("createdAt"),
            Comparator.nullsLast(Comparator.naturalOrder())
        )
        .thenComparingLong(
            request -> ((Number) request.get("requestId")).longValue()
        );


        // Each method call gets its own queue.
        PriorityQueue<Map<String, Object>> queue =
            new PriorityQueue<>(comparator);

        queue.addAll(requests);

        List<Map<String, Object>> result = new ArrayList<>();

        while (!queue.isEmpty()) {
            result.add(queue.poll());
        }

        return result;
    }
}
