package com.foodrecipes.recipe_app.handler;

public record LoginResponse(String accessToken, String tokenType, long expiresIn) {

    static LoginResponse bearer(String accessToken, long expiresIn) {
        return new LoginResponse(accessToken, "Bearer", expiresIn);
    }

    /** The token never reaches a log line. */
    @Override
    public String toString() {
        return "LoginResponse[accessToken=***, tokenType=" + tokenType + ", expiresIn=" + expiresIn + "]";
    }
}
