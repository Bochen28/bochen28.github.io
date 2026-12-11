# Meal Planner (Planer posiłków)

https://bochen28.github.io/meal-planner/

A meal planner in Polish. You type what you have in the kitchen, and it plans breakfast, lunch, dinner and a snack
for 1 to 7 days to hit your daily calories and protein. It can also plan meal prep (cook once, eat for several
days) and builds the shopping list for the whole plan.

- 1,779 recipes, each with amounts and step-by-step instructions that fold out on every meal and recipe card:
  1,339 recipes with calories and macros worked out from the ingredients, plus 440 quick everyday meals
  with calories and macros given by the plan they come from
- about 330 recognised products; you can add your own products and recipes
- daily targets calculated from height, weight, age, activity and goal, or typed in by hand
- cooking mode ("Gotuj krok po kroku"): one large step at a time, timers you can tap in the step text (several can
  run at once), an ingredient checklist scaled to your portions, and the screen stays on (`js/gotowanie.js`)
- shopping list on your phone ("Na telefon"): shows a QR code that holds the whole list in the link after `#`,
  so it never reaches a server. The phone opens the planner on the shopping tab with the list grouped by
  category, ready to tick off (`js/qr.js`, `js/lista-telefon.js`)
- favourites, "I don't like it", swapping a single meal, marking a meal as eaten (takes its ingredients out of the kitchen)
- works offline after the first visit and can be installed as an app (`sw.js`, `manifest.webmanifest`)

Everything is saved only in the browser (`localStorage`); nothing is sent anywhere. The "Cele i ustawienia" tab
can save a backup file and load it on another device.

Plain HTML, CSS and JavaScript with no build step. Recipes live in `js/przepisy*.js` (the quick meals in
`js/przepisy-plan.js`, their steps in `js/kroki-planu.js`), and ingredient recognition and nutrition in
`js/skladniki.js`. When you change any file, bump `CACHE` in `sw.js` so installed copies update.
