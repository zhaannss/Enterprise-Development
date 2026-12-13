package com.foodrecipes.recipe_app.domain;

public sealed interface RecipeStatus permits RecipeStatus.Draft, RecipeStatus.Moderation,
        RecipeStatus.Published, RecipeStatus.Rejected {
    RecipeStatus DRAFT = Draft.DRAFT;
    RecipeStatus MODERATION = Moderation.MODERATION;
    RecipeStatus PUBLISHED = Published.PUBLISHED;
    RecipeStatus REJECTED = Rejected.REJECTED;

    String name();

    static RecipeStatus valueOf(String name) {
        return switch (name) {
            case "DRAFT" -> DRAFT;
            case "MODERATION" -> MODERATION;
            case "PUBLISHED" -> PUBLISHED;
            case "REJECTED" -> REJECTED;
            default -> throw new IllegalArgumentException("Unknown recipe status: " + name);
        };
    }

    enum Draft implements RecipeStatus { DRAFT }
    enum Moderation implements RecipeStatus { MODERATION }
    enum Published implements RecipeStatus { PUBLISHED }
    enum Rejected implements RecipeStatus { REJECTED }
}
