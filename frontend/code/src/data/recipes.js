const A = "/assets/";

export const recipes = [
  { id: "salmon", title: "Lemon & Thyme Roasted Salmon", category: "Dinner", time: "35 min", image: `${A}e00a24a9f00867db.png`, description: "Golden-roasted salmon with fresh herbs, charred lemon and a glossy pan sauce.", author: "Elise Martin", status: "PUBLISHED" },
  { id: "pasta", title: "Wild Mushroom Tagliatelle", category: "Dinner", time: "30 min", image: `${A}24783f7d8216e153.png`, description: "Silky ribbons of pasta with browned mushrooms, thyme and parmesan.", author: "Elise Martin", status: "PUBLISHED" },
  { id: "peach", title: "Grilled Peach Panzanella", category: "Salads", time: "25 min", image: `${A}4c16dc89e696cedb.png`, description: "Juicy peaches, torn bread and basil tossed with creamy burrata.", author: "Elise Martin", status: "PUBLISHED" },
  { id: "cake", title: "Brown Butter Pear Loaf", category: "Desserts", time: "65 min", image: `${A}b031b61cbfb98318.png`, description: "A tender, nutty loaf with ripe pears and a crisp golden edge.", author: "Mia Chen", status: "MODERATION" },
  { id: "drink", title: "Blood Orange Spritz", category: "Drinks", time: "10 min", image: `${A}a9755f396410e7f8.png`, description: "Tart blood orange, sparkling water and a sprig of rosemary.", author: "Elise Martin", status: "REJECTED" },
  { id: "toast", title: "Fig & Ricotta Toast", category: "Breakfast", time: "15 min", image: `${A}f1f6e27245332aa8.png`, description: "Honey-drizzled toast with fresh figs and whipped ricotta.", author: "Elise Martin", status: "DRAFT" },
  { id: "orzo", title: "Lemon Chicken & Orzo", category: "Lunch", time: "40 min", image: `${A}d05c168642ce9683.png`, description: "Tender chicken and creamy lemon orzo, cooked in one pan.", author: "Nora James", status: "MODERATION" },
];

export const categories = ["Breakfast", "Lunch", "Dinner", "Desserts", "Salads", "Drinks"];
