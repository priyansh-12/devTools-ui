package com.devtools.devtoolsservice.utils;

import com.devtools.devtoolsapi.wrapper.HttpRequestWrapper;
import com.devtools.devtoolsservice.exception.BusinessException;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.Map;

@Component
public class WebClientUtil {

    private static final Logger log =
            LogManager.getLogger(WebClientUtil.class);

    private final WebClient webClient = WebClient.builder().build();


        public HttpRequestWrapper sendGetRequest(Map<String,String> headers, String url){
            try{
                log.info("Going to Request Get  for EndPoint :{} ",url);

                ResponseEntity<String> response = webClient.get()
                        .uri(url)
                        .headers(httpHeaders ->
                                headers.forEach(httpHeaders::add))
                        .retrieve()
                        .toEntity(String.class)
                        .block();

                return new HttpRequestWrapper(
                        response.getBody(),
                        response.getStatusCode().value()
                );

            }catch(Exception e){
                log.error("error While Requesting for the Get API :{} :{} ",e.getMessage(),e.getStackTrace());
                return new HttpRequestWrapper(e.getMessage(),500);
            }
    }


    public HttpRequestWrapper handleHttpRequest(
            Map<String, String> headers,
            String url,
            String payload,
            HttpMethod method) {

        try {
            log.info("Going to Request for Endpoint: {}", url);

            return webClient.method(method)
                    .uri(url)
                    .headers(httpHeaders -> headers.forEach(httpHeaders::set))
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(payload)
                    .exchangeToMono(response -> {
                        int statusCode = response.statusCode().value();

                        return response.bodyToMono(String.class)
                                .defaultIfEmpty("")
                                .map(body -> new HttpRequestWrapper( body,statusCode));
                    }).block();

        } catch (Exception e) {
            log.error("Error while requesting API: {}", e.getMessage(), e);

            return Mono.just(new HttpRequestWrapper(e.getMessage(), 500)).block();
        }
    }
}
