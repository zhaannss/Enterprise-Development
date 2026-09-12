public record RecipeId(String value) {
    public RecipeId {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Recipe ID cannot be null or blank");
        }
    }
}