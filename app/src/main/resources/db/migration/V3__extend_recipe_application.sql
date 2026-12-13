ALTER TABLE recipe
  ADD COLUMN author_id uuid,
  ADD COLUMN description text,
  ADD COLUMN category text,
  ADD COLUMN main_image_url text,
  ADD COLUMN preparation_time text,
  ADD COLUMN cooking_time text,
  ADD COLUMN servings integer,
  ADD COLUMN difficulty text;

ALTER TABLE recipe
  ADD CONSTRAINT recipe_author_fk FOREIGN KEY (author_id) REFERENCES app_user(id);

CREATE INDEX recipe_status_idx ON recipe(status);
CREATE INDEX recipe_author_idx ON recipe(author_id);
CREATE INDEX recipe_category_idx ON recipe(category);

CREATE TABLE recipe_ingredient (
  id uuid PRIMARY KEY,
  recipe_id uuid NOT NULL,
  name text NOT NULL,
  quantity text,
  unit text,
  position integer NOT NULL,
  CONSTRAINT recipe_ingredient_recipe_fk
    FOREIGN KEY (recipe_id) REFERENCES recipe(id) ON DELETE CASCADE
);

CREATE INDEX recipe_ingredient_recipe_idx ON recipe_ingredient(recipe_id);

CREATE TABLE recipe_step (
  id uuid PRIMARY KEY,
  recipe_id uuid NOT NULL,
  step_number integer NOT NULL,
  instruction text NOT NULL,
  image_url text,
  CONSTRAINT recipe_step_recipe_fk
    FOREIGN KEY (recipe_id) REFERENCES recipe(id) ON DELETE CASCADE,
  CONSTRAINT recipe_step_unique_number UNIQUE (recipe_id, step_number)
);

CREATE INDEX recipe_step_recipe_idx ON recipe_step(recipe_id);

CREATE TABLE saved_recipe (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL,
  recipe_id uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT saved_recipe_user_fk FOREIGN KEY (user_id) REFERENCES app_user(id) ON DELETE CASCADE,
  CONSTRAINT saved_recipe_recipe_fk FOREIGN KEY (recipe_id) REFERENCES recipe(id) ON DELETE CASCADE,
  CONSTRAINT saved_recipe_unique_pair UNIQUE (user_id, recipe_id)
);

CREATE INDEX saved_recipe_user_idx ON saved_recipe(user_id);
CREATE INDEX saved_recipe_recipe_idx ON saved_recipe(recipe_id);
