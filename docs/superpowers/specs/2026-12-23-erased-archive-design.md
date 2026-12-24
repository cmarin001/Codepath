# The Erased Archive: design

## Intent

Minigames tied to the topics, all inside one big game. The first is an SQL investigation. The learner and their companion solve crimes with real queries, functions, procedures, anonymous blocks, triggers, synonyms and packages. It must be fun first, with animation while solving and at the end.

## Story

It follows the ending of the companion story. Names keep disappearing at 3:17 with a stamp, R-0. Six cases point to a program, `close_empty_files`, written by Aldous Marr. The seventh gives Veyr his own name back. Three later cases repair the damage: they change data, look after the database and use Oracle cursors.

## Database: approaches considered

| Approach | For | Against |
|---|---|---|
| PostgreSQL in the browser (chosen) | Real engine, no server, works for guests, code can be checked | About 6 MB on first use, not Oracle |
| Our own Oracle server | Real Oracle | The published site cannot host one, and strangers' code would run on it |
| Oracle FreeSQL inside the page | Real Oracle, free | Creating objects needs an Oracle account, and the page cannot read results to check them |

The request was "Oracle and general SQL". Cases 1 to 5 are general SQL. Cases 6 and 7 use Oracle syntax through a small translator, say so on screen, and offer the data to paste into FreeSQL.

## Rules

- A case is: dialogue, three clues in the dark, four questions, one accusation, an ending.
- Answers are judged by result, never by text. Programs are judged by calling them.
- A query is stopped after 12 seconds.
- Saved: clues, accepted SQL and closing date. The database is rebuilt by replaying that SQL.
- The story has an order, but no case is locked.

## Limits

- The translator covers the Oracle syntax the cases teach, not all of PL/SQL.
- The Oracle scripts have not been run in full on a real Oracle Database.

## Waiting for instructions

The other doors and the main game that joins them.
