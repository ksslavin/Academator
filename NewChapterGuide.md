# Adding a new Chapter

1. src/content/chapters 
    + open a new .ts file 
2. src/content/index.ts 
    + Import chapterXX from the above .ts file
    + List it as a live chapter (This line loads the content)
3. src/catalog.ts
    + List it as LIVE chapter (Line 48, This is the on-off switch for the page being accessible)