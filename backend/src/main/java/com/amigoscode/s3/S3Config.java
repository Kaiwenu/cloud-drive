package com.amigoscode.s3;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
//import software.amazon.awssdk.http.apache.ApacheHttpClient;

import software.amazon.awssdk.http.apache.ApacheHttpClient;
import software.amazon.awssdk.services.s3.S3Client;
import java.time.Duration;

@Configuration
public class S3Config {

    @Value("${aws.region}")
    private String awsRegion;

    @Bean
    public S3Client s3Client() {
        S3Client client = S3Client.builder()
                .httpClient(ApacheHttpClient.builder().build())
                .region(Region.US_EAST_1)
                .build();

//        S3Client s3Client = S3Client   // Singleton: Use the s3Client for all requests.
//                .builder()
//                .httpClientBuilder(ApacheHttpClient.builder()
//                        .maxConnections(100)
//                        .connectionTimeout(Duration.ofSeconds(5))
//                ).build();
        return client;
    }
}
