package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.domain.DuplicateRecipe;
import com.foodrecipes.recipe_app.domain.DuplicateEmail;
import com.foodrecipes.recipe_app.domain.DuplicateUsername;
import com.foodrecipes.recipe_app.domain.IllegalTransition;
import com.foodrecipes.recipe_app.domain.RecipeNotFound;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.validation.FieldError;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.UUID;

@RestControllerAdvice
public class ApiExceptionHandler {

    static final String CORRELATION_HEADER = "X-Correlation-Id";

    private static final Logger log = LoggerFactory.getLogger(ApiExceptionHandler.class);

    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<ErrorResponse> invalidBody(MethodArgumentNotValidException ex, HttpServletRequest request) {
        FieldError field = ex.getBindingResult().getFieldErrors().getFirst();
        return error(HttpStatus.BAD_REQUEST, "VALIDATION",
                label(field.getField()) + " " + field.getDefaultMessage(), request);
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    ResponseEntity<ErrorResponse> badPathId(MethodArgumentTypeMismatchException ex, HttpServletRequest request) {
        return error(HttpStatus.BAD_REQUEST, "VALIDATION", ex.getName() + " must be a UUID", request);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    ResponseEntity<ErrorResponse> notJson(HttpServletRequest request) {
        return error(HttpStatus.BAD_REQUEST, "VALIDATION", "body must be JSON", request);
    }

    @ExceptionHandler(RecipeNotFound.class)
    ResponseEntity<ErrorResponse> notFound(RecipeNotFound ex, HttpServletRequest request) {
        return error(HttpStatus.NOT_FOUND, "NOT_FOUND", ex.getMessage(), request);
    }

    @ExceptionHandler(NoResourceFoundException.class)
    ResponseEntity<ErrorResponse> noSuchPath(HttpServletRequest request) {
        return error(HttpStatus.NOT_FOUND, "NOT_FOUND", "no such path", request);
    }

    @ExceptionHandler(DuplicateRecipe.class)
    ResponseEntity<ErrorResponse> duplicate(DuplicateRecipe ex, HttpServletRequest request) {
        return error(HttpStatus.CONFLICT, "DUPLICATE", ex.getMessage(), request);
    }

    @ExceptionHandler(DuplicateUsername.class)
    ResponseEntity<ErrorResponse> duplicateUsername(HttpServletRequest request) {
        return error(HttpStatus.CONFLICT, "DUPLICATE", "username already taken", request);
    }

    @ExceptionHandler(DuplicateEmail.class)
    ResponseEntity<ErrorResponse> duplicateEmail(HttpServletRequest request) {
        return error(HttpStatus.CONFLICT, "DUPLICATE", "email already registered", request);
    }

    @ExceptionHandler(IllegalTransition.class)
    ResponseEntity<ErrorResponse> illegalTransition(IllegalTransition ex, HttpServletRequest request) {
        return error(HttpStatus.CONFLICT, "ILLEGAL_TRANSITION", ex.getMessage(), request);
    }

    /** Unknown user and wrong password are one answer, so a caller cannot tell which names exist. */
    @ExceptionHandler(AuthenticationException.class)
    ResponseEntity<ErrorResponse> badLogin(HttpServletRequest request) {
        return error(HttpStatus.UNAUTHORIZED, "UNAUTHENTICATED", "bad username or password", request);
    }

    /** {@code @PreAuthorize} on the service denies inside the controller call, after the filters. */
    @ExceptionHandler(AccessDeniedException.class)
    ResponseEntity<ErrorResponse> forbidden(HttpServletRequest request) {
        return error(HttpStatus.FORBIDDEN, "FORBIDDEN", "not allowed for your role", request);
    }

    @ExceptionHandler(HttpMediaTypeNotSupportedException.class)
    ResponseEntity<ErrorResponse> unsupported(HttpServletRequest request) {
        return error(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "UNSUPPORTED", "Content-Type must be application/json", request);
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    ResponseEntity<ErrorResponse> wrongMethod(HttpServletRequest request) {
        return error(HttpStatus.METHOD_NOT_ALLOWED, "METHOD_NOT_ALLOWED", "method not allowed", request);
    }

    @ExceptionHandler(Exception.class)
    ResponseEntity<ErrorResponse> unexpected(Exception ex, HttpServletRequest request) {
        String correlationId = correlationId(request);
        log.error("Unexpected error, correlationId={}", correlationId, ex);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponse("INTERNAL", "unexpected error", correlationId));
    }

    private static ResponseEntity<ErrorResponse> error(HttpStatus status, String code, String message,
                                                       HttpServletRequest request) {
        return ResponseEntity.status(status).body(new ErrorResponse(code, message, correlationId(request)));
    }

    private static String correlationId(HttpServletRequest request) {
        String fromCaller = request.getHeader(CORRELATION_HEADER);
        return fromCaller == null || fromCaller.isBlank() ? UUID.randomUUID().toString() : fromCaller;
    }

    private static String label(String field) {
        return field.replaceAll("([A-Z])", " $1").toLowerCase();
    }
}
