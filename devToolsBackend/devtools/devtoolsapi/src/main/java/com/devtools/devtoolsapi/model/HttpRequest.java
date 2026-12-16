package com.devtools.devtoolsapi.model;

import jakarta.persistence.*;
import lombok.Data;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;
import java.util.HashMap;
import java.util.Map;

@Entity
@Table(name = "HTTP_REQUEST")
@Data
public class HttpRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "REQUEST_NAME")
    private String RequestName;

    @ManyToOne
    @JoinColumn(name = "PROJECT_ID")
    private Project project;

    @Column(name = "END_POINT")
    private String endPoint;

    @Column(name = "HTTP_TYPE")
    private String httpType;

    @Column(name = "TOTAL_REQUEST")
    private Integer totalRequest;

    @Column(name = "CONCURRENCY_NUMBER")
    private Integer concurrencyNumber;

    @Column(name ="PAYLOAD")
    private String payload;

    @Column(name ="HEADERS")
    private String headers;

    @Column(name="IS_DELETED")
    private Boolean isDeleted;

    public Map<String,String> getHeaderMap(){
        if (this.headers == null || this.headers.isBlank()) {
            return new HashMap<>();
        }
        ObjectMapper mapper = new ObjectMapper();
       return mapper.readValue(
                this.headers,
                new TypeReference<HashMap<String, String>>() {}
        );
    }
}
