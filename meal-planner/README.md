# Meal Planner (Planer posiłków)

https://bochen28.github.io/meal-planner/

A meal planner in Polish. You type what you have in the kitchen, and it plans breakfast, lunch, dinner and a snack
for 1 to 7 days to hit your daily calories and protein. It can also plan meal prep (cook once, eat for several
days) and builds the shopping list for the whole plan.

- 839 recipes with amounts, steps and estimated calories and macros, worked out from the ingredients
- about 330 recognised products; you can add your own products and recipes
- daily targets calculated from height, weight, age, activity and goal, or typed in by hand
- favourites, "I don't like it", swapping a single meal, marking a meal as eaten (takes its ingredients out of the kitchen)
- works offline after the first visit and can be installed as an app (`sw.js`, `manifest.webmanifest`)

Everything is saved only in the browser (`localStorage`); nothing is sent anywhere. The "Cele i ustawienia" tab
can save a backup file and load it on another device.

Plain HTML, CSS and JavaScript with no build step. Recipes live in `js/przepisy*.js` and ingredient recognition
and nutrition in `js/skladniki.js`. When you change any file, bump `CACHE` in `sw.js` so installed copies update.
