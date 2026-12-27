# Evaluarea scorului

Compară scorul vechi (v1) cu cel nou (v2) din scanarea gratuită, pe aceleași CV-uri.

1. Pune CV-urile ca fișiere `.txt` în `evals/cvs/`. Folosește CV-uri inventate sau anonimizate. Folderul e ignorat de git, fiindcă repo-ul e public.
2. Rulează (costă apeluri API: CV-uri x 2 versiuni x 5 rulări):

   ```bash
   node --env-file=.env.local node_modules/vitest/vitest.mjs run --config evals/vitest.config.ts
   ```

   `EVAL_RUNS=3` schimbă numărul de rulări.
3. Rezultatele sunt în `evals/results/scores.csv` (cv, version, run, score, error).

## Ce urmărești
- **Consecvență:** diferența max-min pe același CV. v2 trebuie să fie mai mică decât v1.
- **Acord cu omul:** notează tu (și ideal 2-3 recrutori) aceleași CV-uri, apoi compară cu media scorurilor.
- **Bun-simț:** un CV stricat intenționat (fără date, fără cifre) trebuie să scadă.

Dacă schimbi treptele sau ponderile din `src/lib/resume-scoring.ts`, crește `SCORING_VERSION`.
