import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Enter username: ");
        String username = scanner.nextLine();
        System.out.print("Enter password: ");
        String password = scanner.nextLine();
        System.out.print("Enter recipe ID: ");
        String recipeIdText = scanner.nextLine();
        RecipeAccount account = new RecipeAccount(username, password);
        RecipeId recipeId = new RecipeId(recipeIdText);
        RecipeSaved saved = new RecipeSaved(account, recipeId);
        System.out.println();
        System.out.println("Account: " + saved.account().username());
        System.out.println("Recipe ID: " + saved.recipeId().value());
        System.out.println("Recipe saved successfully!");

        scanner.close();
    }
}