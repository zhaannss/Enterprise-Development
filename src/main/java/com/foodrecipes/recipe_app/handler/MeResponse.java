package com.foodrecipes.recipe_app.handler;

import java.util.List;

public record MeResponse(String email, List<String> authorities) {
}
