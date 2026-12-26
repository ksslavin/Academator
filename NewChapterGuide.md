# Adding a new lesson

The catalog is 4 parts, 18 chapters and 80 lessons. New teaching content is added at lesson level.

1. `src/content/chapters`
    + open a new `.ts` file for the lesson
2. `src/content/index.ts`
    + import the lesson from the above `.ts` file
    + list it in the `LIVE` map under its lesson id, such as `c02-l01` (this line loads the content)
3. `src/content/catalog.ts`
    + add the same lesson id to `LIVE_LESSON_IDS` (this is the on-off switch for the lesson being accessible)

Use `getLesson('cXX-lYY')` for the lesson `meta`. Keep every theory section, worked example, practice question and test item original.

Higher-only lessons set `tier: 'H'` in the catalog. Higher-only chapters (currently 11 and 12) set `higherOnly: true`.
