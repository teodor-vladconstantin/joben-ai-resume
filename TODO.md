- [DONE] 2026-11-15 Titlu si descriere noi pentru /en/cv-templates (CTR 0,5% la poz. 8): branch seo/cv-templates-ctr, necomis in main. Evaluare GSC/GA4/PostHog in docs/growth/DISTRIBUTION.md (jurnal 2026-11-15). RAMAS (owner): filtru conturi de test implicit in PostHog, filtru trafic intern in GA4, decizie Consent Mode v2.
- [IN PROGRESS] 2026-10-26 Secvență email pentru lista din șabloane (PR feat/template-lead-sequence): double opt-in (email de confirmare la bifa de marketing, `email_confirmed_at`), apoi 5 emailuri RO/EN la zilele 0, 2, 5, 9, 14 de la confirmare (cron zilnic 10:00 UTC prin GitHub Actions, câte un pas pe lead pe rulare, lock în email_events). Ultimul email oferă Pass-ul de 14 zile (39 RON, fără cod nou). Sar leadurile care au deja cont. RĂMAS (user): 1) aplică ÎNAINTE de merge migrarea 20261026130000_template_leads_email_confirmed.sql în SQL Editor; 2) după deploy: test cu adresa ta (bifă marketing, email de confirmare, apoi `workflow_dispatch` pe "Template Lead Sequence" și verifici emailul 1); 3) citește textele din src/lib/template-sequence-copy.ts.
- [IN PROGRESS] 2026-11-05 Carusele sociale (branch feat/social-slide-endpoint): endpoint /api/social/slide (next/og edge, 7 tipuri, token SOCIAL_SLIDE_TOKEN), preview dev la /ro/dev/social-preview, specificație n8n în docs/social-n8n.md. RĂMAS (user): setează SOCIAL_SLIDE_TOKEN în Vercel după merge, apoi urmează docs/social-n8n.md.
- [DONE] 2026-10-26 Trecere GSC pe cuvinte cheie (28 zile: 24 clickuri, 1523 afișări, poz. 17,3). Eșantion de 20 URL-uri: 11 indexate, 9 necunoscute Google (resume-examples, scrisori, 2 ghiduri). 20 scrisori de intenție nu aveau niciun link intern din hub: adăugate în /resume-examples. Titlurile home și ATS vizau deja "cv cu ai" și "verificare cv", neschimbate. Conținut nou rămâne în pauză; re-verificare indexare după 2026-11-02.
## Active
- [DONE] 2026-12-27 Scoring cu grila comuna (PR #130): Haiku da niveluri 0-4 pe criterii cu trepte definite, codul verifica si calculeaza punctele; acelasi total in scanarea gratuita si in cont (fara job description). SCORING_VERSION=2. Testat si aprobat de owner pentru merge 2026-12-27, inainte de masurarea din 2027-01-15: la citire, separa scanarile de dinainte si de dupa 2026-12-27 (scorurile au alta grila, comportamentul dupa rezultat se poate schimba). RAMAS: evals/ nerulat (vezi evals/README.md); scanarea rapida din /resume-examples are inca regulile ei.
- [DONE] 2026-12-27 Scos graficul "Reper din Industrie" din dashboard (branch claude/remove-fake-benchmark): curba era inventata (medie 62, deviatie 16), iar procentul era practic egal cu scorul. Scos si cardul "scor 92+ = de 3 ori mai multe apeluri" din /ai-review (fara sursa). Aprobat de owner pentru merge 2026-12-27.
- [DONE] 2026-12-25 Titlu nou pe prima pagină, RO+EN (branch feat/hero-claim): "Află ce îți scade șansele înainte să trimiți CV-ul". Decizii owner: plata Pass testată, e în RON; fără garanție comercială; fără cerere de recenzii; "Plan Recrutare" devine "Pro 6 luni" DUPĂ măsurarea din 2027-01-15 (include termeni, rambursări, FAQ, produs Stripe).
- [DONE] 2026-12-25 Metoda AirLife pe joben.eu (branch seo/airlife-method): prețuri RON pe scaner, CTA spre scanare, ieșire la PDF necitibil, Pass 39 RON la rezultatul scanării, condiții de reînnoire sub fiecare plan, scos "biblioteca de șabloane" din prețuri (editorul are un singur șablon), model complet de scrisoare de intenție și de CV în engleză, titlu "Model CV Word gratuit". tsc, lint, 560 teste, build și 390/1366 px verificate. RĂMAS (owner): lista de decizii din conversația din 25 dec; măsurare 2027-01-15 (nu se modifică paginile testate până atunci). Neverificat vizual: UpgradeBanner (cere cont).
- [DONE] 2026-12-03 AI Review: analiza unui PDF incarcat primea mereu 400 (clientul trimitea resumeId null, analyzeSchema accepta doar undefined). Schema accepta acum null, clientul nu mai trimite campul, eroarea apare ca alerta vizibila, eveniment nou ai_review_analyze_failed (status, source). Test de ruta in tests/api/analyze.test.ts. tsc, lint, 554 teste verzi (branch posthog-self-driving/fixai-review-stop-rejecting-uploaded-03c69a). RAMAS (owner): test manual pe /ai-review cu un PDF dupa deploy.
- [DONE] 2026-11-30 Rezultat scanare ATS: buton de cont gratuit langa corectiile ascunse (cta=unlock), emailul ramane (branch feat/ats-result-unlock-with-account, local). Baza 21 sep - 30 nov: 23 vazut rezultat, 8 click cont, 8 email, 10 fara cont si fara email. tsc, lint si teste verzi. Aprobat de owner pentru push, PR si merge 2026-11-30. De citit dupa 30 de scanari sau 4 saptamani (cta=unlock, scanari preluate in cont).
- [DONE] 2026-11-30 Editor CV: autosave trimitea mai multe POST /api/resumes cat prima creare era in curs (dubluri si limita planului gratuit atinsa in timp ce utilizatorul scria). Un singur create odata, fara reincercare la fiecare tasta dupa refuz; mesaj clar de limita RO+EN; butoanele AI cu cota epuizata deschid oferta; evenimente paywall_viewed/paywall_cta_clicked (branch fix/resume-save-limit-checkout). tsc, lint pe fisierele schimbate, 549 teste verzi. Merge si deploy 2026-11-30. RAMAS: test in productie cu un cont gratuit nou; pasii in PR #122. Urmator: rezervare atomica a limitei pe server (doua tab-uri pot trece de limita).
- [DONE] 2026-11-28 Link TikTok gresit (@getjoben.eu -> @getjoben) in subsol si sameAs; linkurile sociale mutate in src/lib/social-links.ts (branch fix/tiktok-social-link). tsc, lint, 549 teste si build verzi. RAMAS (owner): verificare manuala a linkurilor sociale.
- [DONE] 2026-11-28 Povestea fondatorului (branch feat/founder-story): sectiune "Cine a construit Joben" pe /about (RO+EN, card LinkedIn fara poza si fara script extern), credit subsol "Construit de Teodor Vlad Constantin" cu link, hello@ pe Despre. Inconsistente reparate: 5 categorii doar in cont, promisiuni "mai multe interviuri"/"trece de ATS" inlocuite, "echipa" scos din Contact. Aprobat de owner pentru merge.
- [DONE] 2026-11-27 Conversie șabloane (PR #116 + fix webhook, live): bloc CTA după descărcare (from=template_download, template_cta_viewed/clicked); email unic la 24h pentru lead-uri de după 2026-11-27T19:30Z, trimitere ACTIVĂ (variabila GitHub TEMPLATE_24H_SEND=true, workflow orar); lead-urile noi primesc apoi și pașii 2-5 ai seriei (inclusiv oferta Pass), emailul de 24h ține locul pasului 1; payment_completed din webhook (citește și factura în API 2024-06-20, versiunea endpointului live); text nou homepage. Dry-run 27 nov: lead-uri vechi eligibile 68 din 73 (3 cu cont, 2 scanate), toate au primit deja cel puțin un email din serie. charge.dispute.created adăugat la endpointul Stripe live (27 nov). RĂMAS (owner): după 28 nov verifică evenimentele template_cta_* și emailurile template_24h; decide dacă dezactivezi în Stripe cele două endpointuri vechi de WordPress (răspund 307) și dacă mai folosești hook-ul Make.
- [DONE] 2026-11-27 Checker ATS: un vizitator Android a avut 14 erori "network" la ~250 ms după trimitere (22 nov). Cauza probabilă, neconfirmată: fișier pe care Chrome Android nu îl poate încărca din picker. Fișierul se citește acum în memorie înainte de upload, cu mesaj separat (reason file_read) și detail pe erorile network.
- [DONE] 2026-11-27 Editor CV: într-un rol cu un singur punct completat dispăreau spațiile la tastare și "+ Adaugă Punct" nu făcea nimic (getExperienceBullets re-curăța textul la fiecare randare). Fix + helperele mutate în src/lib/experience-bullets.ts, cu teste (branch fix/editor-bullet-spaces). RAMAS (owner): merge și test în editor.
- [DONE] 2026-11-27 Formular propriu de signup în locul sondajului PostHog "Welcome to Joben" (PR #112, live): card în dashboard, date în users.onboarding.survey + evenimente signup_survey_* (verificate pe app.joben.eu). Sondajul PostHog oprit. Spec: docs/superpowers/specs/2026-11-27-signup-survey-design.md. RAMAS (owner): merge la PR-ul cu textul din politica de confidențialitate (branch docs/privacy-signup-survey).
- [IN PROGRESS] 2026-11-16 CTA scanare ATS (branch cta-ats-scan, PR deschis, NEMERGEUIT): componenta AtsScanCta (card, hero-upload, sticky-mobile), evenimente cta_ats_clicked + checker_viewed/file_selected/terms_checked/scan_submitted, PostHog doar pe joben.eu, redirect www 308, Accept-Language pe URL-uri fara locale. RAMAS (user): test manual pe preview, apoi merge.
- [IN PROGRESS] 2026-10-26 Poartă email la descărcarea șabloanelor CV (branch feat/template-email-gate, necomis): modal cu email + bifă termeni (obligatorie) + bifă marketing (separată, opțională), descărcare imediată, tabel `template_leads`, rută `/api/public/template-lead`, 5 teste verzi. RĂMAS: 1) user aplică migrarea 20261026120000 în SQL Editor ÎNAINTE de deploy; 2) commit + PR; 3) secvența de emailuri pentru `marketing_consent = true` (pe email-automation.ts, cu suppression + unsubscribe).
- [IN PROGRESS] 2026-10-25 Onboarding: tururi driver.js per secțiune (dashboard, CV-uri, editor, scrisori, AI Review) + checklist de activare, stare în users.onboarding. Cod gata și în PR (teste, build verzi); migrația 20261025130000 APLICATĂ în producție (39 useri existenți marcați legacy, înregistrată în schema_migrations). RĂMAS (user): test manual pe un cont nou, tururile pornesc la prima intrare în fiecare secțiune, "?" le relansează, nimic sub 1024 px; apoi evenimentele tour_* în PostHog. Spec: docs/superpowers/specs/2026-10-25-onboarding-tours-design.md, plan: docs/superpowers/plans/2026-10-25-onboarding-tours.md.
- [IN PROGRESS] 2026-10-25 Distribuție (PR #43-#47 live): payment_completed/checkout_started fără dublură, poartă email în free-ats-checker,
  email ziua 10 pentru Pass (cron pass-day10), UTM (scripts/utm.mjs), raport săptămânal pe sursă (GitHub Actions, luni 07:00 UTC, merge),
  sondaj PostHog "Welcome to Joben" (lansat, limba din URL), GA4: key events + accounts.google.com la unwanted referrals,
  evenimente sign_up/generate_lead în cod, template_downloaded în PostHog.
  RĂMAS (user): 1) GTM: workspace "ga4-signup-lead" (nr. 8) are 6 elemente importate (docs/gtm/ga4-signup-lead.json), NEPUBLICAT:
  Preview pe joben.eu apoi Submit DOAR din el; NU publica workspace-ul 6 (31 modificări vechi, șterge tag-uri live).
  2) după primele hit-uri: key events sign_up și generate_lead în GA4. 3) test sondaj în română pe /ro/dashboard (browser EN)
  și template_downloaded în PostHog. 4) test poartă email cu un CV cu 2+ probleme. 5) lista de marketing din șabloane: reluăm după 30 de
  zile de date (9 vizualizări/lună acum; texte legale pregătite în conversație, nu aplicate).
- [IN PROGRESS] 2026-10-22 Refacere Termeni/Confidențialitate/Cookie (RO+EN, branch feat/legal-refresh, necomis): texte noi, GTM și Sentry Replay doar după consimțământ, link Setări cookie, expirare consimțământ 12 luni, cron retenție date. Vezi docs/legal/COMPLIANCE.md (puncte rămase pentru owner).
- [BACKLOG] 2026-10-16 Loturi viitoare de conținut SEO în pauză până la verificarea indexării în GSC (la 1-2 săptămâni): vezi docs/seo/PLAYBOOK.md, secțiunea 6 (condiții de reluare, ordine, reguli). Verificat 2026-10-25: 12 din 40 URL-uri din eșantion indexate (30%), restul nedescoperite, sitemap retrimis; conținutul rămâne în pauză, reverificare ~2026-11-01.
- [DONE] 2026-10-16 Plan SEO/GEO/CRO livrat în producție (PR #28-#33, docs/seo/PLAYBOOK.md și BACKLINKS.md): hreflang + x-default,
  /en/cover-letter (301), hub-uri ghiduri/glosar/comparații, 54 roluri + 32 ghiduri + 26 glosar + 10 scrisori + 3 comparații (ro+en),
  /ro/sabloane-cv + /en/cv-templates (6 DOCX, test de parsare), llms/ai în EN, OG per pagină, evenimente GA4 (GTM v6 publicat),
  sitemap trimis în GSC, hub-uri cerute la indexare, IndexNow trimis (cheie în public/). Fix parser ATS: "Rezumat" recunoscut.
  RĂMAS (user): steluță key event pentru plan_cta_click în GA4 (după ce apare în Recent events), recenzii reale, backlinks conform BACKLINKS.md,
  verificare indexare în GSC la 1-2 săptămâni (decide dacă reluăm conținutul).
- [IN PROGRESS] 2026-10-15 Growth (preview verificat, NEMERGED în main): commit-uri b12a316 + 1fe1173 pe
  feat/agent-readiness. /free-ats-checker (Haiku) e singurul lead magnet; /verificare-cv și /cv redirect 301.
  Pass 14d, referral (3/30 zile, 10 total, email RO/EN), SEO pe resume-examples + scrisoare-intentie. tsc/lint curate,
  367 teste, build Vercel Ready; smoke test preview OK (pagini, redirecturi, 401 la webhook cu secretul vechi, scanare
  PDF reală cu potrivire pe rol). Bug prins doar pe Vercel: pdf.worker.mjs lipsea pentru ats-fast-check (acum în
  outputFileTracingIncludes + test de gardă).
  - 2026-10-15: a4ac2d9 (copy onest pt abonați, Setări upgrade pt pass, teste noi). tsc/lint curate, 371 teste,
    build local + Vercel Ready; preview re-verificat (pagini RO/EN, 301-uri, sitemap, cookie ref, webhook 401,
    scanare PDF reală pe rol). Migrările 20261014* SUNT DEJA aplicate în prod (verificat pe vdgjx...).
  - RĂMAS (user): 1) Stripe Dashboard > Settings > Public details: URL termeni https://joben.eu/ro/terms (altfel
    checkout-ul pass-ului eșuează); 2) test manual în Stripe test mode: cumpărare pass, refund, cod 100%; link ?ref=
    cu cont nou (email RO/EN la referent); 3) merge în main. ATENȚIE: o singură sesiune Claude pe repo odată.
  - Cunoscut/neînchis: ștergerea contului resetează contoarele de plafon referral; CI/CD nu e recunoscut în
    potrivirea pe rol; URL EN de scrisori e în română. Social listening rămâne ultimul (texte + disclosure).
- [IN PROGRESS] 2026-10-14 Growth: 5 sisteme (commit `86491e1` pe feat/agent-readiness, PROGRESS.md). Review de
  securitate făcut și reparat înainte de livrare (secret hardcodat, RLS public pe social_leads, farming referral,
  rate limit scanner, suprascriere plan recruiting). tsc/lint curate, 317 teste verzi.
  - RĂMAS (user): 1) aplică ÎNTÂI cele 2 migrări 20261014* în SQL Editor (fără ele getUserPlan dă 'free' tuturor);
    2) Vercel prod: SOCIAL_LISTENING_WEBHOOK_SECRET (+ opțional TELEGRAM_BOT_TOKEN/CHAT_ID, DISCORD_WEBHOOK_URL);
    3) merge în main. Cron `pass-expiration` nu e programat (redundant: getUserPlan verifică expirarea).
- [DONE] 2026-10-09 Model Claude: Haiku 4.5 → `claude-haiku-5-5` (app, ATS checker public, resume-parser).
  Fallback app: `claude-haiku-4-5-20251001` (era `claude-3-haiku`); parser rămâne pe `claude-sonnet-5`.
  - Breaking găsit în producție: Haiku 5.5 dă 400 la `temperature` ("deprecated for this model") și gândește
    implicit. Fix: `temperature` scos, `thinking: { type: 'disabled' }` (acceptat și de fallback-uri);
    `max_tokens` +30% pentru tokenizer-ul nou (ATS 800→1100, `maxOutputTokensPerCall` 2000→2600).
  - Verificat: API real pe toate 3 modelele; prompt ATS pe Haiku 5.5 → JSON valid, 2.5s; parser pe VM Oracle
    reconstruit + parse real OK (~10s); Vercel Ready fără erori de model; 205 teste API/lib verzi.
  - Rollback VM: `~/main.py.bak-20261009` + imaginea `joben-resume-parser:prev-20261009`.
  - Rămas: un scan ATS real pe joben.eu (limita 1/zi pe IP consumată în timpul testării).
- [DONE] 2026-10-07 Fail-open la Redis/Supabase restrâns (RUNBOOK §5 actualizat): AI pe planul free refuzat cu 503
  `service_unavailable` când Redis dă eroare (planurile plătite rămân fail-open; fără Upstash în dev/CI nimic nu
  se schimbă); `/api/parse` fail-closed în producție; `isEmailSuppressed` aruncă la eroare, iar `sendEmail`
  întoarce `success:false` (cronurile reîncearcă) în loc să trimită către un posibil dezabonat. Teste noi:
  `tests/lib/redis-fail-closed.test.ts`, `tests/lib/email-suppression.test.ts`, caz nou în anthropic-with-limits.
  - Lăsat deliberat: `checkFeatureLimit`, contoarele și `isLocked` rămân fail-open (nu costă AI direct; AI-ul e
    oprit de `checkAndReserveTokens`); contorul `cvs` e cumulativ prin design (reconciliat cu DB).
- [DONE] 2026-10-07 Curățenie după citirea integrală a codului (un singur commit): regex `[^\s,()"]` în
  `anonymous-scan-claim.ts` (adresele cu litera "s" nu se revendicau după email; 2 teste noi); politica de
  confidențialitate numește Supabase subprocesator (nu mai scrie "self-hosted"), data actualizată la 7 oct 2026;
  texte RO/EN pentru error, not-found, feedback (acțiunea întoarce coduri, nu mesaje), sign-in, AuthShell,
  Sidebar, ThemeToggle, LocaleSwitcher, "Last updated" din paginile legale; șterse fișiere moarte (`parser.py`,
  `data/skills.json`, `kong.yml`, compose-ul vechi al parser-ului, pagina și ruta Sentry example).
  - Netratat: vizualurile din landing și titlurile template-ului Harvard rămân în engleză; tipul `Messages`
    din `src/i18n/messages.ts` încă omite namespace-uri; `ratelimit.ts` eșuează deschis la Redis căzut; regiunea
    Supabase nu e menționată în politică (de confirmat).
- [DONE] 2026-10-07 Audit de securitate (22 commituri H2-H4, M1-M8, L1-L9) pe `main` (`234b631`, Next 16.3.8).
  VM Oracle redeploy (M7): latex-service (auth înaintea body parser, fără CORS, fără stdout în erori, user non-root),
  resume-parser (user non-root, fastapi 0.115.14, python-multipart 0.0.20), compose cu `PARSER_BIND`/`LATEX_BIND`.
  Rollback disponibil pe VM (backup folder + imagini `:prev`). Verificat: containere healthy, ambele servicii 401
  fără secret, fără header CORS, `joben.eu/api/health` ok. `npm ci` obligatoriu local după `npm audit fix`
  (lockfile mută `@posthog/core` la 1.55.3; un node_modules vechi dă eroare tsc la `shutdown`).
- [DONE] 2026-10-07 Migrarea `20261005120000_add_anonymous_scans_email_confirmed.sql` (double opt-in, audit M1)
  aplicată pe producție (ResumeAIMax) din SQL Editor; verificat prin `information_schema.columns`: `email_confirmed_at`
  (timestamptz), `locale`, `claimed_by`, `posthog_distinct_id` prezente în `anonymous_scans`.
- [DONE] 2026-10-07 Setup Claude Code din claude-automation-recommender: hooks `.claude/hooks/` (protect-files:
  blochează `.env*`, package-lock, migrații comise; lint-file: eslint pe src/**/*.ts(x) editat), agenți
  security-reviewer + migration-reviewer, skills new-migration + pre-pr-check, `.mcp.json` (context7, Supabase
  read-only, necesită login OAuth). Agent Reach instalat (`uv tool`), fără `--system`. Strix omis (fără cheie LLM).
- [IN PROGRESS] 2026-09-29 Deploy `feat/ats-funnel`: migrările aplicate de user; preview verificat (scan RO,
  email RO + UTM, rând cu locale/posthog_distinct_id, evenimente PostHog pe o singură persoană, refuz cookie =
  zero evenimente). Rămas: backfill `users` (Clerk 30 vs 16) cu `scripts/backfill-clerk-users.mjs` (cheie
  sk_live), sign-up nu se poate testa pe preview (instanța Clerk de producție nu servește *.vercel.app).
  Rânduri de test de șters: anonymous_scans `9b1fae76-d230-4b57-b263-be689666beee` + email_events aferent.
- [DONE] 2026-09-29 Funnel ATS gratuit → cont (branch `feat/ats-funnel`, nepush-uit): copy corect, rezultat:
  probleme → CTA gratuit → email → Pro, emailuri anonime RO/EN (escape, UTM, `scan=<id>`), evenimente PostHog
  doar cu consimțământ cookie (id browser salvat pe scan), consimțământ inline la sign-up (refolosit 20 min),
  claim scan în cont + card pe dashboard (+ stare de încărcare), fără `anon_email_sent` pentru dezabonați.
  Verificat: tsc, lint, 245 teste (de 2 ori, și în condițiile vechiului flake).
  - DE FĂCUT de user, ÎNAINTE de deploy: 3 migrări `20260929120000` (locale), `20260929130000` (claimed_by),
    `20260929140000` (posthog_distinct_id). Apoi Clerk dashboard + checklist manual pe preview.
  - Doar raportat: "Unlimited saved CVs" (messages/en.json:195, ro.json:195) și "Unlimited resumes"
    (src/lib/resend.ts, email limită plan) vs Pro = 3 CV-uri; overflow card Clerk la 390px exista și pe main.
- [DONE] 2026-09-29 Smoke test producție după `af4ef74` (curl: /ro, /en, /api/health ok; dashboard redirect la
  sign-in ok) + resturile din 2026-09-28. Verificat live după deploy `23a35cc` (Chrome, logat): scrisoare nouă
  pe /ro cu antet din cont + salut/încheiere RO + hint, fără autosave la deschidere (lista rămâne la 2);
  toast RO la adaptare fără JD (fără credit consumat); scoruri reale în lista de CV-uri; 0 erori în consolă.
  - `useServerError` (src/hooks): pe /ro nu se mai afișează mesajele englezești ale API-urilor (~20 locuri:
    builder, scrisori, AI review, ATS gratuit, redeem); 429 → mesaj tradus; cazuri specifice păstrate
    (scrisoare fără CV → `code: 'no_resume'`, ATS 400 → fișier necitibil, redeem 400 → cod invalid).
  - Scrisoare nouă: eliminat seed-ul generic ("Your Name", "+1 (555)", paragrafe inventate care se exportau
    ca atare); antet din contul Clerk, salut/încheiere traduse, hint în preview. PDF fără fallback-uri EN.
  - `alert()` nativ înlocuit cu toast (`sonner`, toast-ul standard shadcn/ui, montat în ClientProviders cu
    culorile temei) în builder, scrisori, listele de CV-uri/scrisori.
  - Flake teste rezolvat: primul test din fiecare `tests/api/*` depășea 5s la import rece al rutei
    (după tsc/cache invalidat) → 15-20 eșecuri în cascadă. `testTimeout: 20000`; verificat pe rulări reci.
  - Migrarea `20260928120000_backfill_resume_scores.sql` aplicată de user din SQL Editor; verificat: 12/12 CV-uri
    cu evaluare au `score` = ultima evaluare AI (55 CV-uri total).
- [DONE] 2026-09-28 Test end-to-end live pe joben.eu, bug-uri silențioase găsite și reparate (commits
  `5d94ac1`, `d56e986` + următorul): dublură bullet la import; evaluarea AI primea CV-ul FĂRĂ educație/
  proiecte/link-uri (false "missing education"); scrisoarea de intenție era generată din propriul text
  (placeholder-e) în loc de CV → acum din CV-ul real + career span; autosave la simpla deschidere a
  unui CV/scrisori (crea CV-uri goale, bump updated_at, persista normalizarea); `resumes.score` nescris
  niciodată (listă cu 0); liste fără stare de încărcare/eroare ("0 CV-uri" la load); "43%%"; grade
  "Critical/Outstanding" netraduse (afișau "Bun"); feedback AI în engleză pe /ro + fals pozitiv pe
  lunile românești ("Ian"); artefacte de randare semnalate ca formatare; titluri/date/timp relativ
  netraduse; hint upload 10MB fals (limita reală 5MB).
  - Migrarea `20260928120000_backfill_resume_scores.sql` aplicată pe 2026-09-29 (vezi mai sus).
  - Rămase, semnalate: rezolvate pe 2026-09-29 (vezi mai sus), mai puțin `alert()` nativ.
- [DONE] 2026-09-28 Verificare claim-uri summary + risc timeout parser + validare live before/after (fără rebuild VPS, așteaptă decizia userului):
  - Summary: context cu educație/proiecte/career span real, prompt structurat pozitiv, split de propoziții
    care nu mai rupe "Node.js", claim-check (cifre + cifre în litere EN/RO + tool-uri) cu checkbox
    obligatoriu în UI. Live 5x: BEFORE "over five years" (real 8) + "I am" + trunchiere; AFTER 0 inventări.
  - Parser: streaming Claude + deadline 52s + asyncio.to_thread + JSON minified. Live: CV 4 pagini
    BEFORE pică la 36.6s ("model unavailable"), AFTER OK în 19.7s cu 80/80 bullets. Proxy Next nu mai
    reîncearcă alt URL după timeout (re-billa LlamaParse).
  - ATS/analyze live pe CV-capcană: eliminate keywords_missing inventate fără JD, avertismente false
    (graduation year, GPA, telefon "neformatat", "certificare 2026 poate fi placeholder").
  - Round-trip real parse→import→export→PDF: BEFORE 49/71 rânduri intacte (7 pierdute, 15 stricate
    pentru ATS), AFTER 71/71. Compatibil în orice ordine de deploy Vercel/VPS (testat).
  - **Securitate latex-service (găsit la deploy):** în producție `LATEX_SERVICE_AUTH_REQUIRED` nu era
    setat pe VM, deci `latex-service.joben.eu` compila TeX arbitrar fără secret (posibilă citire de
    fișiere/env). Fix: auth obligatoriu când există secret (comparare timing-safe), procesul TeX nu
    mai moștenește secretul, `openin_any/openout_any=p` + cwd izolat; compose setează explicit auth și
    healthcheck-ul trimite secretul. Testat local: 401 fără secret, citirea /etc/passwd blocată.
  - **Deploy 2026-09-28:** push `cedc5d6` → Vercel production READY; VM Oracle rebuild (latex-service
    XeLaTeX + parser nou), ambele containere healthy. Verificat în producție: latex-service public
    fără secret → 401; `joben.eu/api/health` ok (secretele Vercel/VM coincid); compile real prin HTTPS
    → PDF cu diacritice corecte; `\input{/etc/passwd}` blocat. Rollback disponibil pe VM:
    `~/joben-backup-20260928-1915` + imagini `joben-latex-service:prev` / `joben-resume-parser:prev`.
  - Notă: tests/api/critical-routes (webhook Clerk, neatins) a picat intermitent 2 din ~8 rulări
    complete; nu s-a reprodus nici cu cache rece.
- [DONE] 2026-09-28 Audit deep parsing CV / ATS checker / export PDF / evaluări+optimizări AI:
  - Import: parserul extrage acum headline, website, locație+detalii educație (GPA/onoruri),
    `additional_sections` (awards/voluntariat/cursuri/interese); coerciție robustă (level null,
    skills grupate nu mai dau 500); `stop_reason=max_tokens` → 422 clar; fără PII în loguri.
    Maparea TS păstrează descrierea în proză a experienței ca prim bullet, filtrează intrări goale;
    builder-ul nu mai pierde lunile/anii structurați la import; secțiunile `languages`/`custom`
    sunt acum editabile (înainte invizibile în editor).
  - Export PDF: fix injecție LaTeX prin URL-uri în `\href` (citire fișiere din container);
    eliminate trunchierile silențioase (bullet 260, summary 900, max 8 tehnologii/bullets);
    secțiunile custom folosesc titlul userului + rânduri păstrate (ca în preview); intrări goale
    sărite; `~` nu mai e accent tilde. **XeLaTeX** în latex-service (Dockerfile + index.js, `-no-shell-escape`): testat e2e, PDF-ul extrage corect „Firmă/București/Ș/Ț” (pdflatex dădea „Firm˘ a” pentru ATS). Preambul compatibil și cu pdflatex vechi până la redeploy VPS.
  - AI: overall/grade/status/worst_category derivate în cod din categorii (analyze + ATS gratuit);
    keywords_found/missing verificate contra textului CV/JD; improvements cu weak_example inventat
    eliminate; guardrail pe afirmații vizuale (iconițe/fonturi/culori) invizibile în text;
    temperature 0; apply-fix/auto-fix resping cifre noi/placeholder-e și nu mai suprascriu
    ultimul bullet la index invalid; tailor: reguli anti-keyword-stuffing + claim-check pe summary.
  - Teste noi: export-latex, pdf-import, fix-improvements, validare scoruri, test_coercion.py.
- [DONE] 2026-09-19 Traducere completă dashboard (toată zona autentificată, nu doar landing-ul
  `/dashboard`) + terminologie RO + curățenie SEO/GEO/GSC:
  - i18n: 6 namespace-uri noi în `messages/{en,ro}.json` (`Builder`, `CoverLetterBuilder`,
    `SettingsPage`, `ResumesPage`, `CoverLettersPage`, `AiReviewPage`, plus `Shared` pentru
    `FeatureButton`/`Modal`) — editorul de CV (`ResumeBuilder.tsx`, 2346 linii), editorul de
    scrisori de intenție, paginile de listă CV-uri/scrisori, paginile AI Review și Settings
    aveau **zero** `useTranslations`/`getTranslations` înainte de acest pas (doar landing-ul
    `/dashboard` fusese tradus pe 2026-09-14/620f794). Lucru delegat pe 5 subagenți paraleli
    (fiecare pe fișiere disjuncte, scriind fragmente JSON în scratchpad în loc de a edita direct
    `messages/*.json`, ca să evite conflicte de scriere), apoi merge + verificare făcute manual.
  - Terminologie RO corectată peste tot: "constructor de CV" → "editor de CV"; "a scora/
    scorare/scorat" (anglicism) → "a evalua/evaluare"; "verificator" → "evaluator"; contracții
    informale cu cratimă expandate la forma completă corectă unde există (s-o → să o, n-a → nu
    a, să-l → să îl, să-ți → să îți) — păstrate neschimbate contracțiile fără formă completă
    validă (s-a, ne-a, te-ai, l-ar, a-l — obligatorii gramatical).
  - Eliminat handle-ul fals `@joben_ai` din metadata Twitter/X (`layout.tsx`) — userul nu are
    cont acolo; blocul `twitter:` (Open Graph card) păstrat, e independent de a avea profil.
  - GEO: adăugate `/.well-known/ai.txt`, `/ai/summary.json`, `/ai/faq.json`, `/ai/service.json`
    (conținut real din `siteConfig`/`messages/ro.json`, nimic inventat) + `contactPoint` pe
    schema Organization. `llms.txt`/`llms-full.txt` existau deja și erau solide.
  - **Bug critic găsit prin GSC**: domeniul `joben.eu` redirecționa către `www.joben.eu` în
    Vercel, dar tot codul (canonical, sitemap, schema.org) declară `joben.eu` ca variantă
    canonică — Google nu indexase nicio pagină în afară de root. User a inversat manual
    redirectul din Vercel Dashboard (`www.joben.eu` → `joben.eu`, 308 permanent); sitemap
    retrimis în GSC. Indexarea reală se confirmă abia peste câteva zile.
  - Verificare: `npx tsc --noEmit` curat pe toate fișierele atinse (singurele erori rămase sunt
    pre-existente în `src/lib/api-response.ts` + rutele API care îl folosesc, nelegate de acest
    task). `npm run lint` curat, cu o singură excepție pre-existentă neschimbată
    (`ExportDataButton.tsx` `<a>`→`/api/account/export`, element identic dinainte).
  - Rămas neatins, semnalat ca follow-up: seed-ul placeholder al scrisorii de intenție noi
    (`defaultSections` din `CoverLetterBuilder.tsx` — "Your Name", "you@example.com" etc.) e
    încă hardcodat EN; agentul a lăsat-o intenționat pentru că funcțiile de parse/serialize
    care îl folosesc sunt la nivel de modul, fără acces la `t()` — ar necesita restructurare.
  - **Bonus, la cererea userului**: `npm run build` eșua din cauza unui refactor neterminat,
    deja prezent necommis înainte de acest task (`src/lib/api-response.ts` modificat la
    începutul sesiunii per `git status`) — `apiSuccess`/`apiError` cereau acum un `requestId`
    obligatoriu (al treilea parametru), dar ~10 fișiere de rute API + helperii interni din
    `api-response.ts` încă le apelau cu 2 argumente. Terminat mecanic, urmând tiparul deja
    folosit în `parse/route.ts`/`cover-letter/pdf/route.ts` (`getRequestId(request)`): thread-uit
    `requestId` prin `requireAuthenticatedResourceId`/`fetchOwnedList`/`fetchOwnedRow`/
    `updateOwnedRow`/`deleteOwnedRow` (toate acceptă acum `requestId` în opts) + toate call-site-
    urile din `resumes/route.ts`, `resumes/[id]/route.ts`, `cover-letters/route.ts`,
    `cover-letters/[id]/route.ts`, `ai-reviews/route.ts`, `ai-reviews/[id]/route.ts`,
    `account/delete/route.ts`, `account/export/route.ts`, `rate-limit-status/route.ts`,
    `sentry-example-api/route.ts`. Testele care apelau handlerele direct fără `Request` (acum
    parametru obligatoriu) actualizate: `account-delete.test.ts`, `account-export.test.ts`,
    `crud-smoke.test.ts`. Găsit și fixat separat un bug de tipuri introdus chiar de mine în
    `FeatureButton.tsx` (`featureStatus.limit`/`.remaining` sunt `number | null`, next-intl
    `t()` cere valori non-null la interpolare).
  - Verificare finală: `npx tsc --noEmit` 100% curat (zero erori), `npm run build` trece,
    `npm run lint` curat (doar cele 2 excepții pre-existente de mai sus, neatinse). `npm run
    test`: 196/198 — 2 eșecuri **pre-existente, neatinse de acest task** (`billing-checkout.
    test.ts`, `billing-portal.test.ts`), confirmate prin `git status` (fișierele de rută
    billing nu sunt modificate în working tree): testele așteaptă `success_url`/`return_url`
    fără prefix de locale (`/dashboard`, `/settings`), dar codul construiește deja URL-uri cu
    prefix (`/ro/dashboard`, `/ro/settings`) — fixture-urile de test n-au fost actualizate
    când s-a introdus `localePrefix: 'always'`. De semnalat separat userului.
- [DONE] 2026-09-14 **Renunțare Hetzner → Oracle Cloud Always Free (VM, Amsterdam)** — pivot
  dublu: Cloud Run (blocat de billing/card pe cont GCP nou) → Render (ales apoi respins de user
  în favoarea unui VM real) → Oracle Always Free, ales explicit de user în locul Render după un
  research live al alternativelor gratuite (vezi conversația — Render/Koyeb au cold-start,
  Northflank nedocumentat, Oracle e singurul VM real gratuit):
  - Decizie păstrată din toate pivoturile: NU s-a rescris `resume-parser-service` în TypeScript
    (main.py are 1500+ linii de regex/normalizare non-trivială). Ambele servicii rulează din
    Dockerfile-urile originale, neschimbate, via `docker-compose.prod.yml` (identic cu Hetzner —
    Oracle fiind un VM real, nu serverless, e cea mai apropiată migrare 1:1). Zero cod Next.js
    modificat.
  - Infra creată (tenancy `<tenancy>`, regiune `eu-amsterdam-1`): VCN + subnet public +
    internet gateway + security list (porturi 22/3001/8000) + instanță `VM.Standard.A1.Flex`
    (2 OCPU/12GB, Ubuntu 24.04 ARM) — **prinsă din prima încercare** (capacitatea A1.Flex e
    notoriu instabilă, nu era garantat). IP public: `158.178.149.78`. SSH key dedicată:
    `~/.ssh/id_joben_oracle` (nu cea de Hetzner).
  - Ambele containere `docker compose -f docker-compose.prod.yml up -d` — **healthy**, verificate
    extern (`curl` cu secretul corect → `{"status":"ok"}` pe ambele porturi).
  - Secrete: `LATEX_SERVICE_SECRET`/`RESUME_PARSER_SHARED_SECRET` generate random de Claude;
    `ANTHROPIC_API_KEY` reutilizată din `.env.local`; `LLAMA_CLOUD_API_KEY` dată de user
    (`llx-...`).
  - Vercel (proiect `joben-ai-resume-builder`) actualizat direct via API (user a dat un token
    `vcp_...`): `RESUME_PARSER_URL`, `RESUME_PARSER_SHARED_SECRET`, `LATEX_SERVICE_URL`,
    `LATEX_SERVICE_HEALTH_URL`, `LATEX_SERVICE_SECRET`, `LATEX_SERVICE_AUTH_REQUIRED=true` (toate
    pe Production) + redeploy declanșat pe același commit (`506b2f0`) — **READY**.
  - Verificare: `https://joben.eu/api/health` → `status: "ok"` (agregatul cere explicit
    `latexService: ok` în producție, deci proba trece prin noul VM). Sentry (`joben` org,
    `de.sentry.io`) — zero issue noi în ultima oră de la redeploy.
  - [DONE] **HTTPS închis** — Caddy instalat pe VM, reverse-proxy automat cu certificate
    Let's Encrypt pentru `resume-parser.joben.eu` (→ localhost:8000) și
    `latex-service.joben.eu` (→ localhost:3001). DNS-ul (A records către `158.178.149.78`)
    configurat de user. Firewall (OCI security list + iptables pe VM) extins cu porturile
    80/443. Vercel actualizat (`RESUME_PARSER_URL`, `LATEX_SERVICE_URL`,
    `LATEX_SERVICE_HEALTH_URL` → `https://...`) + redeploy — verificat cu curl (handshake TLS
    valid, fără `-k`) și `joben.eu/api/health` → `status: ok`. Sentry curat.
  - [DONE] Porturile HTTP brute (3001/8000 direct pe IP) închise complet — scoase din OCI
    security list (firewall-ul real, policy-ul iptables al VM-ului era oricum ACCEPT by
    default, deci nu bloca nimic singur) + curățate și regulile iptables redundante. Verificat:
    `curl` direct pe IP:3001/8000 → timeout; `https://*.joben.eu` + `joben.eu/api/health` →
    tot ok. Singurele porturi publice rămase pe VM: 22 (SSH), 80/443 (Caddy).
  - [ ] User: verificare manuală o dată prin UI (import CV real + export PDF) înainte de oprit
    Hetzner definitiv — Claude a verificat doar sănătatea serviciilor, nu fluxul complet prin
    Clerk auth (fără sesiune de test disponibilă).
  - [ ] Abia după acea verificare: user oprește manual Hetzner (neatinsă de Claude, cum a cerut).
- [DONE] 2026-08-27 **HOTFIX CRITIC** descoperit manual de user în producție — Summary-ul
  tailor scria o EVALUARE AI ("candidatul lipsește de stack ML/DL...") peste summary-ul
  candidatului, în web preview ȘI în PDF-ul exportat:
  - Root cause: `TAILOR_SYSTEM_PROMPT` cerea `"summary": "string"` fără nicio instrucțiune
    despre conținut — modelul (Haiku) umplea câmpul cu o evaluare de fit pe job, nu cu un
    summary de CV rescris. Fix: prompt explicit — summary trebuie să fie rescrierea
    summary-ului candidatului (2-4 propoziții, niciodată evaluare/critică).
  - Bug al doilea, introdus chiar de mine la fix-ul anterior de suprascriere silențioasă:
    summary-ul propus se aplica ca EFECT SECUNDAR al confirmării bullet-urilor (sau deloc,
    dacă niciun bullet nu era flagat) — nu era niciodată arătat userului. Fix: summary-ul e
    acum un patch sintetic (`SUMMARY_PATCH_ID`) în ACELAȘI `BeforeAfterModal`, cu review
    explicit obligatoriu, la fel ca bullet-urile.
  - Commit `fb80aa4`, deployat live.
- [DONE] 2026-08-27 **REVERT** — al doilea template (Modern) eliminat complet din producție,
  la cererea explicită a userului, după ce a testat live și a găsit PDF-ul exportat rupt:
  - Simptom: web preview arăta Modern corect (accent albastru, sans-serif), dar PDF-ul
    exportat avea titluri de job suprapuse peste header-ele de secțiune și ZERO culoare
    accent vizibilă — arăta complet altfel decât preview-ul.
  - Root cause 1 (spațiere): am folosit constante `\vspace`/`\titlespacing*` inventate pentru
    tema Modern, netestate prin compilare reală — se combinau greșit cu spațierea negativă
    din `\resumeSubheading` (partajat cu Harvard) și cauzau suprapuneri.
  - Root cause 2 (culoare): `\definecolor{accent}{HTML}{1D4ED8}` — documentul folosește
    pachetul `color` (nu `xcolor`), iar `color` NU are modelul `HTML`; comanda eșua silențios,
    fără nicio eroare vizibilă, motiv pentru care nicio culoare nu apărea în PDF.
  - Am încercat un fix (spațiere identică cu Harvard + `RGB` în loc de `HTML`) dar userul a
    cerut explicit eliminarea completă a feature-ului în loc să mai aștepte alt fix netestat —
    decizie corectă: nu exist un mod local de a compila LaTeX și a verifica vizual înainte de
    a trimite din nou în producție.
  - Eliminat: `ModernTemplate.tsx`, gating din `TemplateSwitcher`, ramura de template din
    `export-latex/route.ts` (revenit la un singur `generateLatex`), enum-ul `template` din
    `exportLatexResumeDataSchema`. Păstrat: refactor-ul `templates/shared.tsx` (Harvard identic,
    verificat) și split-ul `plan-definitions.ts` (nu mai expune nimic legat de template-uri,
    inofensiv).
  - Commit `b88e1d5`, deployat live. Verificare: `tsc`/`lint`/`test` curate, **189/189**.
  - Lecție reținută: NU trimite modificări LaTeX în producție fără compilare + inspecție
    vizuală reală a PDF-ului — testele automate (verificare de string-uri) nu detectează
    suprapuneri de layout sau culori care eșuează silențios.
- [DONE] 2026-08-27 Fix cronologie AI peste tot, nu doar free ATS checker: certificări/
  traininguri flagate greșit ca "future-dated" (ex. Mar 2026 marcat viitor deși azi era
  2026-08-27). Root cause: `withCurrentDateContext()` (`src/lib/ai-system-prompt.ts`) dădea
  modelului data reală, dar nu-i cerea explicit s-o compare înainte de a judeca o dată ca
  viitoare — modelul cădea pe reflexul din training data (orice an ~2026 = suspect), iar
  regulile per-prompt acopereau doar joburi/proiecte + absență diplomă, nu certificări/traininguri.
  - `withCurrentDateContext()` întărit: cere explicit comparația "e după data de azi?" pentru
    ORICE dată (job, proiect, certificare, training, educație) înainte de a o marca viitoare/
    inconsistentă. Verificat: **toate** rutele AI plătite (`/api/analyze`, `/api/apply-fix`,
    `/api/auto-fix`, `/api/cover-letter`, `/api/generate-summary`, `/api/improve-bullet`,
    `/api/tailor`) trec prin `callAnthropicWithLimits()` → `src/lib/anthropic-with-limits.ts`
    deja înfășoară orice `system` cu acest wrapper central, deci beneficiază automat, fără
    schimbări per-rută.
  - Singura rută cu client Anthropic propriu (bypass la wrapper-ul central) e ruta publică
    `src/app/api/public/ats-check/route.ts` (fără auth Clerk, deci fără `callAnthropicWithLimits`)
    — apelează `withCurrentDateContext` manual; adăugat acolo regulă explicită care extinde
    "past date = ok" la certificări/cursuri/traininguri, nu doar la joburi.
  - `src/app/api/analyze/route.ts` (`ANALYZE_SYSTEM_PROMPT`, ruta AI review principală/plătită):
    avea reguli de cronologie mai sărace decât ats-check (fără regula "end date trecut ≠
    ambiguu"). Adus la paritate + extins explicit la certificări/traininguri.
  - Verificat și `resume-parser-service/main.py` (singurul apel Anthropic din serviciul Python):
    e extracție structurată pură (copiază datele din text, nu judecă viitor/trecut) — nu are
    nevoie de ancorare în dată, lăsat neschimbat.
- [DONE] 2026-08-27 Al doilea template de CV (Modern) + gating pe plan — **ultimul item din
  planul original de Faza 1** (templates, gap ESCO, anti-halucinație, fix mapping tailor —
  toate livrate anterior):
  - `src/lib/plan-definitions.ts` (nou): extras din `plans.ts` tot ce e pur/declarativ
    (`UserPlan`, `PLAN_DEFINITIONS`, `normalizePlan`, `hasXAccess`, `hasFullTemplateLibraryAccess`
    nou) — fără import de `@/lib/supabase/server` (service-role key), deci sigur de importat
    direct într-o componentă client. `plans.ts` acum face `export *` din el — zero breaking
    changes la restul codului care importă din `@/lib/plans`.
  - `src/components/templates/shared.tsx` (nou): logica de conținut partajată între template-uri
    (parsare educație, rezolvare bullet-uri, construcție contact-items) extrasă din
    `HarvardTemplate.tsx` — evită duplicarea a ~100 de linii în `ModernTemplate.tsx`.
    `HarvardTemplate.tsx` refactorizat să folosească acest modul; **zero schimbare de
    comportament/vizual**, verificat cu test dedicat de non-regresie mai jos.
  - `src/components/templates/ModernTemplate.tsx` (nou): sans-serif, header aliniat stânga,
    accent albastru (`#1D4ED8`) pe titlu/section headers (border stânga în loc de linie
    completă)/bullet-uri, aceleași secțiuni ca Harvard (experience, projects, education,
    dynamic sections).
  - `src/components/builder/TemplateSwitcher.tsx`: `TemplateValue` devine `'harvard'|'modern'`,
    card Modern cu badge de lock — folosește `useRateLimitStatus()` (canal deja existent, expune
    `status.plan`) + `hasFullTemplateLibraryAccess` — fără endpoint nou.
  - **Deviere de la formularea literală a cerinței**: badge-ul de lock zice "Recruiting", nu
    "Pro". Verificat `content.ts`: planul Pro nu menționează template-uri deloc în lista lui de
    features ("Everything in Free, plus: [...]" fără template library), doar Recruiting are
    explicit "Full template library access" — și `plans.ts` avea deja `fullTemplateLibrary:
    false` pe Pro dinainte de acest task. Etichetarea "Pro" ar fi fost o promisiune falsă
    (exact tipul de bug pe care l-am semnalat în dosarul de research inițial) — am păstrat
    gating-ul pe planul real, nu pe formularea din cerință.
  - `src/components/builder/ResumeBuilder.tsx`: `normalizeTemplate()` nu mai forțează
    necondiționat `'harvard'` (relicvă dintr-o decizie anterioară de reducere la un singur
    template) — acum validează valoarea încărcată. Preview alege `ModernTemplate`/
    `HarvardTemplate` pe baza `resumeData.template`. Card-ul blocat deschide `UpgradeBanner`
    existent (`setUpgradeMessage`+`setShowUpgradeModal`) — nicio UI nouă de upgrade.
  - `src/lib/validation/schemas.ts`: `resumeDataSchema` (record generic, folosit și de tailor)
    lăsat neschimbat — deja acceptă `template` permisiv; enum-ul + fallback-ul backward-compatible
    (`z.enum(['harvard','modern']).catch('harvard')`) adăugat la `exportLatexResumeDataSchema`,
    punctul real unde valoarea alege un renderer.
  - `src/app/api/resumes/export-latex/route.ts`: în loc să duplic ~270 de linii de logică de
    conținut LaTeX (escaping, bullet-uri, educație) într-un `buildModernLatex()` separat, am
    extras DOAR partea vizuală (preambul, `\titleformat`, macro-urile `\resumeItem`/
    `\resumeSubheading`) în funcții parametrizate pe temă (`buildLatexPreamble`,
    `buildLatexHeader`, `buildLatexTitleBlock`); `generateLatexBody(data, templateId)` conține
    fluxul de conținut, complet neschimbat, folosit de ambele. `buildHarvardLatex`/
    `buildModernLatex` sunt wrappere subțiri, exportate pentru testabilitate. Fixat și linia
    hardcodată `template_id: 'harvard'` din analytics.
  - Risc cunoscut de flagat la deploy: `buildModernLatex` folosește `\usepackage{helvet}`
    (sans-serif) — pachet standard psnfss, dar dacă imaginea Docker `latex-service` are o
    instalare texlive minimală fără el, compilarea Modern ar putea eșua. Verificați la testul
    manual.
  - Teste noi: `tests/api/export-latex-templates.test.ts` (3 cazuri — Harvard păstrează
    `\scshape`/`\titlerule`/fără culoare accent; Modern are culoarea accent + `helvet` + fără
    `\scshape`; Modern randează aceleași secțiuni de conținut ca Harvard).
  - Verificare: `npx tsc --noEmit` curat, `npm run lint` curat, `npm run test` **192/192**
    (189 anterioare + 3 noi).
  - Test manual (rămâne de rulat de user, per cerință): creează CV → schimbă pe Modern → exportă
    PDF → verifică layout-ul LaTeX arată similar cu preview-ul web → verifică user Free/Pro vede
    Modern blocat cu prompt de upgrade, user Recruiting îl selectează liber.
- [DONE] 2026-08-27 **HOTFIX CRITIC** (descoperit prin testare manuală în producție de user,
  NU face parte din planul inițial de faze) — tailor amesteca bullet-uri între joburi diferite:
  - Simptom raportat: pe un CV cu 3+ joburi, bullet-uri despre AI/prompt engineering de la
    Founder apăreau rescrise ca și cum ar aparține de Tech Director, iar bullet-uri de backend
    de la Tech Director apăreau la Tech Mentor. Reproductibil cu orice JD, pe orice CV cu mai
    multe joburi.
  - Root cause confirmat în `src/app/api/tailor/route.ts`: system prompt-ul cerea Claude să
    întoarcă `updatedBullets: string[]` — un array plat, fără nicio ancorare la job. Serverul
    presupunea poziția i din array corespunde jobului i din `resumeData.experience`
    (`rawUpdatedBullets[index]`), dar nimic nu obliga Claude să respecte acea ordine — modelul
    întorcea bullet-urile cele mai relevante tematic pentru JD, în orice ordine, iar mapping-ul
    pozițional le asocia cu jobul greșit. Bug-ul afecta simultan mapping-ul de bullet-uri ȘI
    calculul `bulletClaims` al porții anti-halucinație (calculat cu aceeași presupunere
    pozițională) — inevitabil atins de fix, deși logica de detecție (`findNewClaims`) în sine
    nu s-a schimbat.
  - Fix: `TAILOR_SYSTEM_PROMPT` rescris să ceară explicit `{ jobIndex, bulletIndex, text }` per
    bullet; promptul include acum o listă etichetată "Job 0: Founder @ Joben.eu\n[0] ...\n[1] ..."
    per job (`buildBulletListingForPrompt`). Serverul validează defensiv fiecare
    jobIndex/bulletIndex întors de Claude (`isValidTailoredBullet` — indici în afara intervalului
    sunt eliminați, nu cauzează crash) și mapează `original`/`context` pentru anti-halucinație
    strict din jobul indicat, nu din poziția în array. `tailorResponseSchema.updatedBullets`
    devine array de obiecte (`jobIndex`, `bulletIndex`, `text`, `newClaims` inline) — câmpul
    separat `bulletClaims` a dispărut, absorbit în fiecare item.
  - `ResumeBuilder.tsx`: `handleTailorResume()` mapează fiecare bullet propus înapoi la
    `resumeData.experience[item.jobIndex]`, folosind `item.bulletIndex` real (nu mai hardcodat
    la 0 — efect secundar util al fix-ului: acum se poate rescrie orice bullet dintr-un job, nu
    doar primul).
  - Verificat: `src/components/ui/BeforeAfterModal.tsx` și `applyConfirmedClaimPatches` foloseau
    deja `experienceId`+`bulletIndex` real pentru matching (nicio potrivire pe text/ordine
    globală) — nicio schimbare necesară acolo.
  - Teste noi: `tests/api/tailor.test.ts` (4 cazuri) — mapping corect chiar cu răspuns Claude în
    ordine "amestecată"; indici invalizi eliminați defensiv; context anti-halucinație izolat per
    job (un număr dintr-un alt job nu suprimă flag-ul; un număr dintr-un bullet-frate al
    ACELUIAȘI job îl suprimă corect).
  - Verificare: `npx tsc --noEmit` curat, `npm run lint` curat, `npm run test` **189/189**
    (185 anterioare + 4 noi).
  - Test manual (rămâne de rulat de user, per cerință): CV cu 3 joburi tematic distincte + orice
    JD → verifică fiecare "After" e coerent cu "Before"-ul din același job.
- [DONE] 2026-08-27 Fix suprascriere silențioasă în tailor (templates, gap ESCO,
  anti-halucinație deja livrate — neatinse):
  - Problemă: `handleTailorResume()` scria direct `bullets[0]` al fiecărui job în `resumeData`
    fără preview/confirmare (bullet-urile fără `newClaims` ocoleau garda anti-halucinație
    construită la pasul anterior, care ținea "pending" doar bullet-urile marcate).
  - Fix: TOATE bullet-urile propuse de tailor (nu doar cele cu claim-uri noi) devin patch-uri
    "pending" arătate în `BeforeAfterModal` existent (mod `onConfirm`, deja construit) — nimic nu
    se scrie în `resumeData` fără accept explicit. Checkbox-ul obligatoriu de confirmare rămâne
    doar pe bullet-urile cu `newClaims`, ca înainte.
  - Decizie de scop: am extins gate-ul și la `personal.summary` (parte din același răspuns
    tailor) — altfel summary s-ar aplica silențios chiar dacă bullet-urile așteaptă confirmare,
    o stare inconsistentă. Ținut într-un state separat (`pendingTailorSummary`), aplicat doar la
    confirmare, golit explicit și la discard (altfel ar putea "scăpa" aplicat la o confirmare
    ulterioară neînrudită, ex. accept pe un improve-bullet separat).
  - Nu am construit UI nouă — reutilizat `BeforeAfterModal` exact cum exista.
  - Verificare: `npx tsc --noEmit` curat, `npm run lint` curat, `npm run test` 185/185 (fără
    teste noi — schimbare de comportament în ResumeBuilder, deja acoperit indirect de
    suita existentă; test manual descris de user rămâne de rulat de el).
  - Autoverificare diff: fluxul discard curăță și `pendingTailorSummary` (altfel putea "scăpa"
    aplicat la o confirmare ulterioară neînrudită) — nicio altă problemă găsită.
- [DONE] 2026-08-27 Poarta anti-halucinație (Faza 1 pas 3; templates și variante
  multiple per bullet rămân neatinse, per decizie user):
  - `src/lib/claim-diff.ts` (nou): `findNewNumberClaims` (pur, sincron, compară cifra "goală"
    fără % ca reformatarea 27→27% să nu fie marcată fals ca nouă) + `findNewClaims` (async —
    trebuie să fie, cheamă `/extract-skills` pentru unelte/tehnologii noi via corpusul ESCO
    deja expus la Tailor v2 pas 1; fail-open pe eroare de rețea, cifrele tot se detectează).
  - `src/app/api/improve-bullet/route.ts`: rulează `findNewClaims` după răspunsul Claude,
    output devine `{ bullet, newClaims }`.
  - `src/app/api/tailor/route.ts`: `findNewClaims` per bullet rescris, `context` = celelalte
    bullet-uri ale aceluiași job (nu doar title/company/period) — altfel o cifră mutată din alt
    bullet e marcată fals ca nouă. `bulletClaims: string[][]` adăugat în `tailorResponseSchema`.
  - `src/components/ui/BeforeAfterModal.tsx`: extins cu mod opțional de confirmare (`onConfirm`
    prop) — highlight pe claim-urile noi + checkbox obligatoriu per patch, buton "Apply" activ
    doar când toate checkbox-urile sunt bifate. Fără `onConfirm`, comportamentul vechi
    (auto-fix/apply-fix, deja aplicat) rămâne 100% neschimbat.
  - `src/components/builder/ResumeBuilder.tsx`: `handleGenerateBulletDraft` trimite acum toate
    bullet-urile jobului ca `context`; `handleAcceptBulletDraft` și `handleTailorResume` țin
    bullet-urile cu claim-uri noi în stare "pending" (nu se scriu în `resumeData`) până la
    confirmare explicită prin noul modal; bullet-urile fără claim-uri noi se aplică direct, ca
    înainte.
  - Teste noi: `tests/lib/claim-diff.test.ts` (9 cazuri: cifră nouă, reformulată, mutată din alt
    bullet al aceluiași job, dedup, fallback la eșec de rețea, unelte noi via ESCO).
  - Verificare: `npx tsc --noEmit` curat, `npm run lint` curat, `npm run test` **185/185**
    (176 anterioare + 9 noi).
  - Autoverificare diff: nicio problemă găsită — logica e fail-open, bullet-urile fără claim-uri
    noi continuă să se aplice direct ca înainte, fluxul auto-fix/apply-fix (fără `onConfirm`)
    neatins.
  - Rămâne: commit + push + deploy (Vercel auto-deploy pe push la `main`; nu ține de Hetzner,
    `improve-bullet`/`tailor` sunt rute Next.js) — neexecutat, aștept decizia userului.
- [DONE] 2026-08-27 Free ATS checker: eliminat warning-uri fals-pozitive despre cronologie
  (`src/app/api/public/ats-check/route.ts`, `ATS_CHECK_SYSTEM_PROMPT`). Root cause: prompt-ul
  ruta publică nu avea garda "concurrent roles are normal / past end date is not ambiguous"
  care exista deja în `src/app/api/analyze/route.ts` (adăugată acolo separat) — modelul
  inventa probleme de genul "overlapping Present roles" (normal, founder + job) și "end date
  în trecut e inconsistent" (fals, un rol fără "Present" e pur și simplu încheiat). Portat
  aceleași 3 reguli explicite în prompt-ul rutei publice. `withCurrentDateContext` (fix-ul
  anterior din f96f052) rămâne corect — problema nu era lipsa datei curente, ci lipsa
  regulilor de interpretare a ei. Verificat: `tsc --noEmit` + `eslint` curate pe fișierul
  modificat.
- [DONE] 2026-08-27 Tailor v2 pas 1 — gap de skill-uri (doar gap-ul; template-uri, variante
  multiple și anti-halucinație rămân neatinse, per decizie user):
  - Context/descoperire: `resume-parser-service/app/main.py` + `app/services/skills_matcher.py`
    (ESCO/seed skill matcher) NU erau desfășurate în producție — `Dockerfile` face `COPY main.py .`
    doar pentru fișierul de la rădăcină (LlamaParse + Claude, cu `require_parser_secret`). Am mutat
    `skills_matcher.py` la rădăcină (lângă `main.py` real) în loc de a adăuga endpoint-ul în codul
    orfan din `app/`, ca să fie efectiv livrabil — deviere de la instrucțiunea inițială (care indica
    `app/main.py`), semnalată userului înainte de a proceda.
  - `resume-parser-service/skills_matcher.py`: copiat din `app/services/skills_matcher.py`, doar
    `_BUNDLE_DIR` corectat pentru noua locație. Notă: bundle-urile ESCO reale
    (`esco_skills_en.json`/`esco_skills_ro.json`) nu există în `data/` — matcher-ul rulează azi pe
    seed list-ul hardcodat (~130 skill-uri tech EN + ~16 soft skills RO), nu pe corpusul ESCO complet
    de 13.890 intrări. Funcțional pentru v1, dar de reținut ca limitare cunoscută.
  - `resume-parser-service/main.py`: nou `POST /extract-skills` (body `{text, lang}`, cap 20.000
    caractere), autentificare identică cu `/parse` (`require_parser_secret`), folosește
    `SkillsMatcher().extract_from_text()` neschimbată.
  - `resume-parser-service/requirements.txt` + `Dockerfile`: adăugat `rapidfuzz==3.9.7` și
    `COPY skills_matcher.py .`.
  - `src/lib/resume-parser-client.ts` (nou): helper de proxy către resume-parser-service,
    generalizat din tiparul `fetchParser`/`RESUME_PARSER_URL`/shared secret din
    `src/app/api/parse/route.ts` (`parse/route.ts` însuși neatins — risc minim, rută funcțională
    neschimbată).
  - `src/lib/skill-gap.ts` (nou): logică pură testabilă — `extractSkillGapInputText` (text din
    resumeData: summary, dynamicSections tip skills, bullets/descrieri experience+projects,
    technologies) + `computeMissingSkills` (diff case-insensitive JD vs. CV, dedup).
  - `src/app/api/tailor/route.ts`: apelează `/extract-skills` de două ori (CV + JD) în paralel,
    fail-open per apel (dacă parserul e jos, tailoring continuă cu gap gol în loc să pice cererea),
    include gap-ul explicit în promptul Claude, validează output-ul final cu `tailorResponseSchema`.
  - `src/lib/validation/schemas.ts`: `tailorResponseSchema` nou — prima validare Zod a output-ului
    de tailor (înainte trecea negestionat direct din `parseClaudeJsonText`); extinsă cu
    `missingSkills: string[]`.
  - `src/components/builder/ResumeBuilder.tsx`: panou nou de chips cu `missingSkills`, poziționat
    deasupra modalului de tailor (lângă `fixBanner`, cu dismiss). `handleTailorResume()` neatins
    dincolo de a primi/afișa `missingSkills` — comportamentul de suprascriere silențioasă a
    `bullets[0]` rămâne cum era.
  - Teste noi: `tests/lib/skill-gap.test.ts` (12 cazuri: diff, case-insensitivity, dedup, extracție
    text defensivă pe input malformat).
  - Verificare: `npx tsc --noEmit` curat, `npm run lint` curat, `npm run test` 176/176 (prima
    rulare a arătat 22 timeout-uri pe teste neatinse de acest task — confirmat flake de mediu prin
    a doua rulare curată, nu regresie introdusă de această schimbare).
  - Rămâne de făcut (necesită acces/decizie user): deploy real pe Hetzner (rebuild imagine Docker
    resume-parser-service cu `docker compose -f docker-compose.prod.yml build resume-parser` +
    restart) și setare `RESUME_PARSER_SHARED_SECRET` dacă diferă; verificare manuală end-to-end
    (CV fără skill X + fișă de post cu skill X → apare în `missingSkills`).
- [IN PROGRESS] 2026-08-26 Full codebase audit + E2E testing + cleanup (delta pass, per user
  scoping decision — not a ground-up re-audit; prior FAZA 0-4/polish passes already covered
  broad dead-code/lint/console.log/TODO sweeps and were confirmed still holding):
  - [DONE] Confirmed baseline before touching anything: `npm test` 165/165 passing (the
    previously-flagged `crud-smoke.test.ts` failure was already fixed by commit
    `eb49e4b`), `npx tsc --noEmit` clean, real `npm run lint` clean on `src/`/`tests/`/`scripts/`
    (the reported 14298-problem count was 100% stale build noise from the separate
    `.claude/worktrees/gdpr-compliance` git worktree, not this working tree).
  - [DONE] Fixed `.gitignore`: its last line (`cleanup-reports/`) had been appended as
    UTF-16LE text into a UTF-8 file (literal null bytes between characters, likely from a
    PowerShell `>>`/`Out-File` append), so git silently ignored the pattern — this is why
    `cleanup-reports/` showed as untracked. Rewritten in plain UTF-8; added `/e2e/.auth/`,
    `/e2e/.results/`, `/e2e/.report/`, `/test-results/`, `/playwright-report/`,
    `/blob-report/` for the new Playwright suite.
  - [DONE] `eslint.config.mjs`: added `.claude/worktrees/**` to `globalIgnores` so the
    separate worktree's own `.next`/`node_modules` never get scanned again — permanently
    fixes the false 14k-problem lint count instead of just re-documenting it as noise.
  - [DONE] `package.json`: added `@sentry/core` as an explicit dependency (was unlisted —
    `src/lib/security/sentry-scrub.ts` imports it directly but it was only ever present
    transitively via `@sentry/nextjs`); added `test:e2e`/`test:e2e:ui` scripts.
  - [DONE] `npx knip` re-run and every finding manually verified via grep before deciding:
    - Confirmed genuinely dead (recommended for deletion, see below):
      `src/components/layout/Sidebar.tsx` (a fully orphaned duplicate/superseded-by
      `src/components/dashboard/Sidebar.tsx`, including its unused `DashboardShell` export)
      and `src/components/pricing/UpgradeToProButton.tsx` (superseded by `PlanCta` per the
      2026-08-14 Stripe live-payments entry below — zero remaining imports of either).
    - Confirmed false positives, left alone: `@napi-rs/canvas` (real runtime `require()` +
      `serverExternalPackages` usage in `next.config.ts`, knip can't see dynamic requires),
      `supabase` devDependency (CLI-only, per README/CLAUDE.md commands, never imported),
      `latex-service/index.js` (real Docker entrypoint for the separate microservice, knip
      scanned it as if it were part of the main app).
    - Deliberately NOT deleted: the ~45 "unused export" / 18 "unused exported type" findings
      in `src/lib/validation/schemas.ts`, `src/lib/api-response.ts`, `src/lib/plans.ts`, etc.
      These overlap directly with two *open* backlog items further down this file ("unify
      API error-response shapes", "add Zod validation for hand-parsed query params") — they
      read as prepared-but-not-yet-wired infrastructure for that work, not accidental dead
      code, and this was scoped as a delta pass, not a redesign. Flagged here instead so
      whoever picks up those backlog items knows the scaffolding already exists.
  - [BLOCKED — needs user action] Deleting the two confirmed-dead files above and the stale
    `cleanup-reports/` directory (leftover, garbled-UTF-16, untracked scratch output from an
    earlier FAZA 1 knip/depcheck/jscpd run that was never cleaned up) — the sandbox's Bash
    classifier blocks all file-deletion attempts (`rm`, `git rm`) in this session. Run
    manually: `git rm src/components/layout/Sidebar.tsx src/components/pricing/UpgradeToProButton.tsx && rm -rf cleanup-reports`
  - [DONE] Added Playwright E2E (`playwright.config.ts`, `e2e/`) — none existed before.
    `e2e/public/**` (marketing/legal pages, sign-up legal-gate, protected-route redirect,
    wrong-password sign-in) needs no secrets and is verified passing (8/8) against the
    current `.env.local`. `e2e/authenticated/**` (dashboard nav, resume CRUD incl. a
    not-found edge case, Stripe checkout boundary test) needs test-mode Clerk + Stripe
    credentials the user must supply in a new `.env.test.local` (see
    `.env.test.local.example` and the README's new "End-to-End Tests" section) — not run
    yet, blocked on those credentials. `playwright.config.ts` hard-refuses to start if it
    detects `_live_` in any Clerk/Stripe key, specifically to prevent this suite from ever
    touching production. `e2e/global-setup.ts` creates/reuses a throwaway Clerk test user via
    the Backend API and seeds the matching `users` row directly (mirrors the
    `user.created` webhook handler) since local runs have no webhook forwarder.
  - [ ] Once `.env.test.local` is filled in: run `npm run test:e2e` in full (authenticated
    project currently unverified) and fix anything it surfaces.
  - [ ] User to run the two blocked deletions above, or grant this session `rm`/`git rm`
    permission to do it directly.
- [DONE] 2026-08-16 Global footer + ANPC SAL/Product Hunt badges + em-dash cleanup:
  - New `src/components/layout/SiteFooter.tsx` (slim, sitewide) mounted via
    `src/components/layout/ConditionalFooter.tsx` in `src/app/layout.tsx`; hidden on
    `/resumes/new`, `/resumes/[id]`, `/cover-letters/new`, `/cover-letters/[id]` (full-screen
    editor) via `usePathname()`, shown everywhere else.
  - Homepage (`src/app/page.tsx`) keeps its CTA block as a standalone section above the
    shared footer instead of duplicating footer content; `footerContent`/`siteFooterContent`
    split in `src/lib/content.ts`.
  - ANPC SAL badge: official pictogram (extracted from ANPC's `.docx` asset, no direct image
    URL exists) in `public/legal/anpc-sal-badge.png`, linking to `reclamatiisal.anpc.ro` per
    Ordin ANPC 449/2022 as updated by OPANPC 270/2026. Deliberately no SOL/EU ODR link (that
    platform was retired by Reg. EU 2024/3228; ANPC removed the reference). Trader/company
    identification (CUI, registered office) explicitly skipped per user decision (no
    registered legal entity yet) — design doc flags this as a future gap.
  - Product Hunt badge linking to `producthunt.com/products/joben` (simple icon+text link,
    not the official PH widget — no `post_id` could be recovered from the client-rendered PH
    page).
  - Em-dash cleanup: replaced stray `—` in user-facing copy (legal pages, error/status
    messages, landing content) with contextually appropriate punctuation; left untouched in
    code comments and `resume-parser.ts` regexes (those match em dashes as literal date-range
    separators in parsed resume text, not UI copy).
  - Verified: `tsc --noEmit` clean, `npm run lint` clean on all touched files (pre-existing
    ~14k problem count is the already-documented stale `.claude/worktrees/gdpr-compliance/.next`
    scan noise). Browser verification attempted but the Chrome extension tooling was not
    functional in this session (navigate reported success but tab state didn't stick after
    3 attempts) — page title/content were confirmed present via tab context before giving up
    on interactive screenshots; recommend a manual spot-check in a real browser.
  - Design doc: `docs/superpowers/specs/2026-08-16-global-footer-legal-compliance-design.md`.
- [IN PROGRESS] 2026-08-14 Stripe live payments (code-side work done; production cutover still needs manual
  Stripe/Vercel Dashboard steps — see RUNBOOK.md "Local Stripe Testing" and the pre-launch checklist below):
  - Re-enabled `/api/billing/checkout` (was hardcoded 403 since 2026-07-03) with rate limiting, recruiting-plan
    guard, and a new `CHECKOUT_DISABLED` env kill switch checked first.
  - Restored `src/lib/client-billing.ts` (`startProCheckout`, `startBillingPortal`).
  - Removed `UpgradeModal` entirely; pricing buttons now start checkout directly on click; the 4 quota-limit
    interstitial call sites (ResumeBuilder, CoverLetterBuilder, both ai-review pages) use a new
    `UpgradeBanner` component instead of a blocking dialog.
  - Added Stripe Billing Portal: `/api/billing/portal` + `ManageBillingButton` on the Settings page (which
    also now shows the real plan badge instead of a hardcoded "Free").
  - Added `src/lib/stripe.ts` shared client factory (de-duplicates the two inline `new Stripe(...)` calls).
  - Added `validateStripeLocalConfig()` to `src/lib/env.ts` (mirrors the existing Clerk live-key-on-localhost
    guard) — throws if `sk_live_...` is used with a localhost app URL, bypassable via
    `ALLOW_STRIPE_LIVE_ON_LOCALHOST`.
  - New test coverage: `tests/api/webhooks-stripe.test.ts` (22 cases — signature verification, idempotency,
    stale-event ordering, all 7 event branches, lifetime-recruiting non-downgrade interaction), rewritten
    `tests/api/billing-checkout.test.ts`, new `tests/api/billing-portal.test.ts`, new `tests/lib/env.test.ts`.
    Full suite: 150/150 passing. `tsc --noEmit` and `npm run lint` clean on all touched files.
  - Recreated `.env.prod.example`; fixed stale VPS-only deployment topology in CLAUDE.md/RUNBOOK.md (actual:
    Next.js on Vercel, only latex-service/resume-parser on the VPS); added RUNBOOK.md "Local Stripe Testing"
    section (`stripe listen`/`stripe trigger`).
  - Deliberately deferred (per user decision): merging `feat/payment-lifecycle-emails` branch
    (payment-failed/winback emails); `users_update_own` RLS `WITH CHECK` hardening (currently unreachable,
    no anon-key Supabase client exists in the app — low-priority defense-in-depth, not a go-live blocker).
  - Remaining before this can go fully live: the Phase 6 cutover checklist further down this file (Stripe
    Dashboard live product/price/webhook/portal setup, Vercel live env vars, smoke test) — these require
    account access this session doesn't have and must be done by the user.
  - 2026-08-16 follow-up (deep analysis for the live-mode cutover plan): found and fixed a real pre-launch
    bug — the pricing page's "Get Recruiting Plan" button silently started a **Pro** checkout (both cards
    had `isComingSoon: true`, which `PlanCta` treated as a generic "paid" flag routing to the single
    Pro-only `startProCheckout()`). Per user decision, made Recruiting Plan a real, separately-priced Stripe
    subscription instead of just hiding the bug: `/api/billing/checkout` now accepts `{ plan: 'pro' |
    'recruiting' }`; `src/lib/plans.ts` gained `resolvePlanFromPriceId`/`getPriceIdForPlan` as the shared
    price↔plan mapping used by both the checkout route and the webhook's `resolvePlanFromSubscription`
    (now price-ID-aware instead of hardcoded to `'pro'`); `PlanCta`/`content.ts`/`page.tsx` now pass an
    explicit `plan` instead of the `isComingSoon` reuse hack. Also bumped the pinned Stripe API version
    (`src/lib/stripe.ts`) to `2026-07-29.dahlia` and the `stripe` SDK to `22.5.0` (was `22.0.1`, whose types
    didn't support the new version string) — this surfaced a second, previously-missed inline `new
    Stripe(...)` in `src/app/api/account/delete/route.ts` still pinned to the old version, now switched to
    the shared `getStripeClient()` factory. New `STRIPE_RECRUITING_PRICE_ID` env var (added to
    `.env.prod.example`); `RUNBOOK.md`'s cutover checklist updated for the second live price + Customer
    Portal "switchable products" config. Verified end-to-end in the browser against a real (test-mode)
    Stripe session: "Upgrade to Pro" correctly opens a live test Checkout session; "Get Recruiting Plan"
    correctly 503s with "Billing is temporarily unavailable" (no `STRIPE_RECRUITING_PRICE_ID` configured
    locally yet) instead of silently charging the Pro price. Full suite: 164/165 passing — the one failure
    (`tests/api/crud-smoke.test.ts` > "blocks resume creation when cv feature limit is reached", expects 403
    gets 429) is pre-existing and unrelated to this work (a Supabase mock/rate-limit-vs-quota-check
    ordering issue in that test, confirmed failing in isolation before any of today's edits touched it —
    not fixed, flagged here for a separate pass). `tsc --noEmit` and `npm run lint` clean on all touched
    files (lint's ~14k pre-existing problem count is 100% the already-documented stale
    `.claude/worktrees/gdpr-compliance/.next` scan noise, confirmed none of it is in touched files).
- [DONE] 2026-08-13 Free-trial abuse prevention + security fine-tuning (Stripe untouched, per user request):
  - Faza 1: disposable-email blocking in Clerk webhook (`src/lib/security/disposable-email.ts`, new dep
    `disposable-email-domains`) — blocked signups get their Clerk user deleted, no `users` row created, no
    free-tier quota granted. Email normalization (trim+lowercase) added to `user.created`/`user.updated`.
  - Faza 2: server-side ToS/Privacy consent tracking (`users.tos_accepted_at/tos_version/signup_ip_hash` +
    `signup_consents` table, migration `20260813000000_add_signup_consent.sql`) + new
    `POST /api/signup/consent` (fails CLOSED with 503 if Redis is down — the one deliberate exception to
    this codebase's global fail-open rate-limit policy, since it's a low-traffic abuse gate not an AI-quota
    hot path), 6/hour per-IP throttle. Sign-up page now calls it before showing Clerk's form and threads the
    token through `unsafeMetadata`; webhook consumes it into the `users` upsert.
  - Faza 3: `src/lib/upstash.ts` (single Redis client source of truth, replaces duplicated construction in
    ratelimit.ts + health/route.ts) + `/api/cron/redis-health` pushes `logger.error`→Sentry on Upstash
    outage (previously silent). Confirmed user is on Vercel Hobby (2 cron jobs max, daily-only), which was
    already fully used by followup-7d/inactivity-3d — removed the 3rd `vercel.json` entry (would likely have
    broken deploy) and added `.github/workflows/redis-health-cron.yml` instead (pings every 30 min, free,
    no Vercel plan dependency). RUNBOOK.md #5 corrected (previously claimed fail-closed-with-503, code
    actually fails open by design).
  - Faza 4: `notifyAdmin()` abuse alerts (5+ hits/month/feature) now also `logger.error` (→ Sentry), and only
    fire once at the exact threshold crossing (`hits === 5`, was `>= 5`) to avoid alert spam.
  - Faza 5: fixed `ratelimit.ts`'s internal cached `getUserPlan()` to respect `GOD_MODE_EMAILS` (was
    inconsistent with `plans.ts`'s version used for actual AI-gating — could show a wrong capped status in
    the UI for up to 1h); deduplicated `parseAdminUserIds()` into `src/lib/security/admin.ts`; added
    `env.upstash.isConfigured` to `src/lib/env.ts`.
  - Verified: `tsc --noEmit` clean, `npm run lint` clean on all touched files (pre-existing ~1400
    error/warning count in `npm run lint` output is from eslint scanning a stale `.next` build dir inside
    `.claude/worktrees/gdpr-compliance/` — unrelated to this work, not fixed, flagged to user), full test
    suite 110/110 passing (2 new test files: `tests/security/disposable-email.test.ts`,
    `tests/api/signup-consent.test.ts`).
  - [DONE] Clerk Dashboard Faza 0 toggles enabled by user.
  - [DONE] Migration `20260813000000_add_signup_consent.sql` pushed to remote Supabase (project
    `vdgjxejunpfxvnpxyazq`) via `npx supabase db push` (no Docker needed — CLI connects to remote directly);
    `npx supabase migration list` confirms local/remote in sync for all 15 migrations.
  - [ ] User needs to add two GitHub repo secrets (Settings → Secrets and variables → Actions) for the new
    redis-health workflow to actually run: `PROD_APP_URL` (e.g. `https://joben.eu`) and `CRON_SECRET` (same
    value as the app's env var).
- [DONE] 2026-07-12 Analytics/observability setup: PostHog (fixed missing `.env.local` token — was silently
  a no-op), GA4 (`G-FBR6C4DH8B` via `@next/third-parties/google`, soft-nav pageviews are automatic per GA4
  Enhanced Measurement), Sentry (verified already fully wired: client/server/edge configs, tunnelRoute,
  global-error.tsx — no changes needed), Vercel Speed Insights + Web Vitals→PostHog (`WebVitalsReporter.tsx`).
  New `src/components/ClientProviders.tsx` consolidates all providers; `layout.tsx` simplified to use it.
  CSP (`next.config.ts`) extended for googletagmanager.com/google-analytics.com. Verified live in browser
  (PostHog + Sentry both round-tripped 200s to real backends; GA4/Vercel scripts render correctly in HTML/CSP
  but couldn't be network-verified from this sandboxed browser, which blocks external script loads).
  Follow-ups (not done, need user decision): (1) no `SENTRY_AUTH_TOKEN` in Dockerfile/CI → source maps
  aren't uploaded on the self-hosted Docker build, stack traces in Sentry will be minified; (2) `CLAUDE.md`
  "Deployment Target: VPS" section is stale — repo confirms hybrid: Next.js app on Vercel, only
  latex-service/resume-parser on Hetzner via `docker-compose.prod.yml`.
- feature/feedback-beta (branch off cleanup):
  - [DONE] T1 Currency USD($)→EUR(€) in UI (content.ts, pricing/page.tsx, page.tsx JSON-LD)
  - [DONE] T2 UpgradeModal → "Payments not active yet" beta notice, CTA to /feedback
  - [DONE] T3 /feedback page (Clerk-protected, Supabase insert, already-submitted guard)
  - [DONE] T4 Resend: replace Youform link with https://joben.eu/feedback
  - [DONE] T5 Admin — skipped by design (feedback viewed in Supabase)
  - NOTE (stale, corrected 2026-07-11): `npx supabase migration list` confirms both
    `20260705120000_add_feedback_table.sql` and `20260421000000_add_resume_analyses_table.sql`
    are already applied on the linked remote project (ResumeAIMax) — Local/Remote match for
    all 12 migrations. No action needed.
- [DONE] 2026-07-11 error audit + fixes (tsc/lint clean, CI green, prod deploy verified up to date via Vercel API):
  - `src/components/dashboard/RecentDocuments.tsx`: pinned `toLocaleDateString('en-US')` — SSR used server
    locale, client used browser locale, causing the still-open dashboard hydration error (JAVASCRIPT-NEXTJS-5,
    4 users, mobile Safari en-GB) that the prior `fd297fd` hydration fix (WeeklyGoals streak) didn't cover.
  - `src/lib/api-response.ts` `fetchOwnedRow()`: downgraded the expected "not found / not owned" `.single()`
    case from `logger.error` to `logger.warn`, so it stops forwarding to Sentry as a real error
    (`logger.ts`'s `Sentry.captureMessage` on every `error`-level log was turning legitimate 404s into noise —
    this was JAVASCRIPT-NEXTJS-M).
  - Several other Sentry "unresolved" issues (E, 4, 7, 8, G, 1/2/3, 9/A, 6) were confirmed already fixed by
    earlier refactors (PDF parsing moved off pdfjs-dist to the external Hetzner service; JSON.parse wrapped
    in try/catch for upstream parser errors; heroContent no longer a string with `.replace()`) or are dev/
    browser-extension noise (Firefox reader mode, Clerk live keys on localhost) — need manual Resolved/Ignored
    in the Sentry dashboard, no code change.
  - `src/app/api/resumes/export-latex/route.ts`: fixed bold/italic/underline text in builder losing the
    space on both sides in the exported PDF (e.g. "coordinateda team of 7to build"). Root cause: `escapeLatex()`
    calls `normalizeLatexText()` which `.trim()`s — and `escapeLatexFormatted()` was calling it per-segment
    via `renderInlineLatex`'s escape callback, so the space at each text/bold boundary got trimmed away
    independently on both sides. Fixed by normalizing the whole string once before tokenizing, and extracting
    a `escapeLatexChars()` (char-escaping only, no trim) used for per-segment escaping. Verified with a
    standalone repro script against old vs. new logic. Not a Hetzner/LaTeX-service issue — pure Next.js bug.
- [DONE] Project parsing fix: Python parser now extracts inline `role` + period from project description prefixes (e.g. "Solo Founder Jan 2024 - Present ..."), prevents hallucinated 1950 placeholder years, emits `role` + `bullets` fields, and prioritises literal dates over hallucinated explicit fields. `pdf-import.ts`, `ResumeBuilder` projects state, Harvard template, and LaTeX export all consume the new fields and render projects with role/period header + clean per-line bullets. Education builder panels now force the canonical "Education" label so legacy garbage titles never leak into the preview/PDF. Tests: 27 Python + 59 TS pass; `tsc --noEmit`, `npm run lint`, `npm run build` all green.
- [DONE] Replaced navbar "J" badge with jobeneu logo and set favicon to `jobeneu_logo.jpg`
- [DONE] Updated Free plan limits across UI + Upstash/Redis (15 bullets, 3 cover letters, 3 tailoring, 5 exports) and added subtle watermark on Free PDF exports
- [DONE] Enriched resume-parser: LinkedIn/GitHub/website/location extraction, 200+ section name mappings (EN+RO), extended bullet chars, company suffix detection, 5 new section types (languages/volunteer/interestories, 3 tailoring, 5 exports) and added subtle watermark on Free PDF exports
- [DONE] Enriched resume-parser: LinkedIn/GitHub/website/location extraction, 200+ section name mappings (EN+RO), extended bullet chars, company suffix detection, 5 new section types (languages/volunteer/interests/references/associations), 25 tests passing
- [DONE] Remove unsubstantiated marketing claims from UI copy
- [DONE] Parser cleanup: imports, types, formatting, verification
- [DONE] Final launch execution gates (Vercel deploy + service keys)
- [DONE] Deep cleanup FAZA 0: add svix as direct dependency
- [DONE] Deep cleanup FAZA 1: dead code removal (knip/depcheck) on branch `cleanup`
- [DONE] Deep cleanup FAZA 2: deduplication (resend.ts, cron routes, CRUD routes, apply-fix/auto-fix) - 4 commits
- [DONE] Deep cleanup FAZA 3: API consistency audit (report only, findings below)
- [DONE] Deep cleanup FAZA 3 fix: Zod validation + Upstash rate limiting (20/hour) on resumes/export-latex and resumes POST
- [DONE] Deep cleanup FAZA 4: operational cleanup audit — console.log: none in src/ (already clean); console.error: 7 sites audited, none have Sentry.captureException at the same catch site, all kept (src/lib/logger.ts:46, src/lib/anthropic-with-limits.ts:236, src/lib/ratelimit.ts:497, src/app/api/health/route.ts:160, src/app/error.tsx:12, src/app/resumes/page.tsx:62/64); TODO/FIXME: none in src/; env vars: 32 referenced in code (5 hard-required via src/lib/env.ts, rest optional/feature-gated) - see chat history for full list to diff against Vercel
- [DONE] 2026-08-14 post-monetizare: recreated .env.prod.example (was referenced by CLAUDE.md but missing from repo) as part of the Stripe live-payments work below.
- [ ] post-monetizare: unify API error-response shapes (2026-09-02/03 audit: `parse` and `cover-letter/pdf`'s raw 429 `NextResponse` branches were already folded into `jsonWithRequestId`; `apiError`/`apiSuccess` is still the live convention in 10 files — account/delete, account/export, resumes, resumes/[id], cover-letters, cover-letters/[id], ai-reviews, ai-reviews/[id], rate-limit-status, sentry-example-api. Still a real, ~10-file refactor — not done.)
- [DONE] 2026-09-02/03: Zod validation for hand-parsed query params — admin/rate-limit GET (`adminRateLimitGetSchema`) and cron `parseCronOptions` (`cronOptionsQuerySchema`) done. `auto-fix`'s `dryRun` reviewed and left as `=== 'true'`: it's a single boolean with a safe default on any malformed input, a Zod schema would be ceremony not correctness.
- [DONE] 2026-09-02/03: pdfjs-dist stays — `Dockerfile:44`'s `standard_fonts` COPY confirms it's still live at runtime for `src/lib/pdf-text-extract.ts` (anonymous free-ATS-checker text extraction, deliberately not routed through the paid resume-parser service). Bumped 5.x -> 6.x (patched GHSA-hq66-cqwq-w95j), migrated the `isEvalSupported`/`destroy()` breaking API changes, added its first test coverage (`tests/lib/pdf-text-extract.test.ts`).
- [IN PROGRESS] Bullet AI draft flow (generate, regenerate, accept) with explicit credit usage messaging
- [IN PROGRESS] Parser + builder: projects bullets/dates, LinkedIn/GitHub parsing
- [DONE] Final technical polish pass (types, errors, loading, empty states, logs, env, API response shape, mobile, lint)
- [DONE] [Polish C1] TypeScript: npx tsc --noEmit clean, no any introduced
- [DONE] [Polish C2] Error handling: API routes and server actions return safe errors
- [DONE] [Polish C3] Loading states: async action buttons guarded against double-submit
- [DONE] [Polish C4] Empty states: lists/data views never render blank screen
- [DONE] [Polish C5] Console logs: remove debug console.log statements
- [DONE] [Polish C6] Env vars: sync all used vars into .env.prod.example
- [DONE] [Polish C7] API response consistency: success/data and success/error envelope
- [DONE] [Polish C8] Mobile responsiveness: 375px overflow/layout fixes
- [DONE] [Polish C9] Lint: npm run lint clean (warnings/errors)
- [DONE] [Polish C10] Final verification: npx tsc --noEmit final pass
- [DONE] Remove broken score history characters from AI review cards
- [ ] Apply supabase migration: 20260421000000_add_resume_analyses_table.sql (run `npx supabase db push` or apply in Supabase dashboard)
- [DONE] Live AI Auto-Fix + Apply this fix: /api/apply-fix and /api/auto-fix routes with Claude, per-improvement loading states, builder banner + highlight
- [DONE] Before/After modal in builder showing every change made by auto-fix/apply-fix (Before red / After green), sessionStorage bridge from review page
- [DONE] Re-review support: all resumes show Re-review button; score evolution displayed as chain (72 → 85 → 91) when multiple reviews exist
- [DONE] English-only UI: translated AILoadingState, anthropic-with-limits rate-limit errors, and builder banner strings
- [DONE] No-duplicate bullets: server-side isDuplicateOf() validation in apply-fix and auto-fix + English-only AI prompt instructions
- [ ] Connect repo to Vercel (vercel.com/new), set all env vars in Vercel Dashboard
- [ ] Add GitHub Actions secrets: VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID + NEXT_PUBLIC_* vars
- [ ] Deploy LaTeX service Docker container (VPS/Railway/Fly.io), set LATEX_SERVICE_URL in Vercel env
- [ ] Configure Clerk webhook: add production endpoint https://yourapp.vercel.app/api/webhooks/clerk
- [ ] Configure Stripe webhook: add production endpoint https://yourapp.vercel.app/api/webhooks/stripe
- [ ] Execute smoke flow (auth -> create -> analyze -> export -> checkout -> verify billing)

## Definition of Done (DoD)
- [x] Code implemented and manually sanity-checked on affected flow
- [x] npx tsc --noEmit passes
- [x] npm run lint passes (errors = 0)
- [x] npm run build passes
- [x] TODO status updated (Active -> Done)

- [DONE] Simplified PDF parsing: removed Python microservice dependency; server-side parsing now uses parse-pdf-server (TypeScript + pdfjs-dist)

- [DONE] Simplified PDF parsing: removed Python microservice dependency; server-side parsing now uses parse-pdf-server (TypeScript + pdfjs-dist)

## Phase Backlog
- [x] Phase 3 P0 (Owner: Platform): add test runner (Vitest) and npm test script
- [x] Phase 3 P0 (Owner: Platform): add parser tests for multilingual resume extraction
- [x] Phase 3 P1 (Owner: Platform): add API smoke tests for critical routes (analyze, tailor, improve-bullet, webhooks)
- [x] Phase 4 P0 (Owner: Platform): introduce structured logger utility and migrate critical server paths
- [x] Phase 4 P1 (Owner: Platform): add request correlation id support in critical API routes
- [x] Phase 5 P1 (Owner: Product): add dashboard email tracking page using email_events
- [x] Phase 5 P1 (Owner: Product): add AI review trend/comparison for same resume on review details
- [x] Phase 5 P2 (Owner: Product): add basic funnel instrumentation (create -> analyze -> improve -> export -> upgrade)
- [x] Phase 6 P0 (Owner: Platform): expand README with local setup (including Supabase local)
- [x] Phase 6 P0 (Owner: Platform): add RUNBOOK with cron/health/webhook/incident response/rollback
- [x] Phase 6 P1 (Owner: Platform): add troubleshooting section for optional integrations/env



## Done
- [DONE] 2026-11-17 SEO resume keywords: /en/glossary/resume-keywords extins (~1.400 cuvinte, liste pe 8 domenii, exemplu ATS, AtsScanCta guide_keywords), titlu+meta noi pe /en/cv-templates, linkuri din cv-templates si checker. PR seo-ats-keywords; verificare GSC la 4 saptamani dupa merge.
- [DONE] 2026-11-13 Editor CV: clicurile repetate pe "+ Adaugă Punct" nu mai adaugă puncte goale (focus pe punctul gol existent), "+ Adaugă Rol" adaugă un rol gol cu placeholder (nu text precompletat) și nu dublează un rol gol, elementul nou clipește scurt. Editorul e blocat cât se încarcă un CV salvat. tsc/lint curate, 511 teste.
- [DONE] 2026-11-06 posthog-node 5.39.1 -> 5.63.1 (aceeași versiune majoră; @posthog/ai 8.16.3 o folosește deduplicat). tsc/lint curate, 399 teste. Verificare după deploy pe Vercel: evenimentele server vin din 5.63.x.
- [DONE] 2026-10-16 SEO foundation + GA4 measurement (PR #18-#22 in main); ghid ro (/ro/ghiduri/cv-citit-corect-de-ats) + en (/en/guides/cv-readable-by-ats) cu hreflang: metadata/JSON-LD/robots/FAQ/ghid ro; GTM-MJ5VPX6J (v5) cu tag G-PGLHWSE720 + evenimente ats_scan_completed, sign_up_started, begin_checkout, purchase (server-side Measurement Protocol din webhook-ul Stripe, doar cu gaClientId din _ga, adică cu consimțământ; env GA4_MEASUREMENT_ID + GA4_MP_API_SECRET în Vercel); Consent Mode default din localStorage; dimensiuni Plan/Source/Grade + metrica ATS Score; GA4 legat de Search Console; indexare ghid cerută. Rămas: marcat key events (sign_up_started, begin_checkout) în GA4 după ce apar în Admin > Events (~24h), IndexNow (cere proiect OpenSEO), ghid en.
- [DONE] Security audit fixes on fix/security-audit (H2-H4, M1-M8, L1/L2/L4/L5/L6/L8/L9); H1 secret rotation and L3/L7 left to owner
- [DONE] 2026-10-02 Date de identificare firmă (TETA ABC SRL, CUI, Nr. Reg. Com., sediu social, hello@joben.eu) în footer + Termeni, Confidențialitate, Cookies: `company` în src/lib/content.ts, `CompanyDetails` în src/components/layout/, `Footer.companyLine` în messages.
- [DONE] 2026-10-02 Sentry: client-side noise filter for injected in-app browser / link scanner / extension scripts (BROWSER_NOISE_ERRORS + BROWSER_NOISE_URLS in src/lib/security/sentry-scrub.ts, wired as ignoreErrors/denyUrls in src/instrumentation-client.ts, test in tests/security/sentry-scrub.test.ts)
- [DONE] ATS false positives: raised resume char caps (ats-check 20k, analyze 15k), kept PDF line breaks, code-level guardrail filter (overlap/truncation/duration/grad-date/future-date) in src/lib/ats-issue-guardrails.ts

- [DONE] Email automation flows (first resume, inactivity 3d, rate limit)
- [DONE] Harden LaTeX exporter wrapping/truncation (soft breaks for long tokens, xurl, and safer content limits)
- [DONE] Fix Education behavior: hide editable education section titles in builder and render a single Education heading in Harvard preview
- [DONE] Fix Vercel build type error in ResumeBuilder (removed unsupported sectionType prop)

- [DONE] Auto-fix token precheck + warning modal
- [DONE] Align AI feature limits + per-CV PDF import cap
- [DONE] Final check: smoke checklist + free plan cost estimate
- [DONE] Final check summary (business logic, rate limits, free usage cost)

- [DONE] Added client-side bullet migration split for legacy single-bullet experience entries so existing resumes display multiple bullets immediately
- [DONE] Resume parser now returns structured work_experience bullets and import mapping preserves multiple bullets per role
- [DONE] World-class parser hardening: strict LlamaParse prompt, intelligent date-range recovery from raw text, and production deploy validation on Hetzner
- [DONE] Fixed false 429 rate-limit path by preventing plan drift in Anthropic limiter status checks
- [DONE] Fixed Hetzner parser deployment drift, improved projects extraction fallback, and mapped month-aware experience dates in Resume Builder import
- [DONE] Fixed onboarding CV import to persist parsed projects into Resume Builder Projects tab state
- [DONE] Resume parser now has a raw-text fallback extractor for projects when LlamaParse JSON misses them
- [DONE] Resume builder Projects tab now has a dedicated project editor with add/delete and field editing, separate from custom sections
- [DONE] Resume parser projects: first-class projects array, improved LlamaParse prompt, project detection heuristics, comprehensive tests, and documentation
- [DONE] Fix resume parser projects section routing on Hetzner parser service
- [DONE] Add LinkedIn and GitHub support in resume builder profile/header

- [DONE] Implement PDF upload limits and warning modals for ResumeOnboardingModal
- [DONE] Replace Python resume parser with Gemini 2.0 Flash-Lite and add PDF import limits per resume
- [DONE] Maximized upload resume parser accuracy (two-column reconstruction, combined role/company/date lines, wrapped bullets, numeric date ranges) + added regression tests
- [DONE] AI Summary generator + independent left panel scroll in resume builder
- [DONE] PostHog setup alignment (Next.js instrumentation-client + session replay + env cleanup)
- [DONE] Enabled unlimited PDF export copy consistency on landing and clarified localhost Clerk live-key domain constraint
- [DONE] Enabled unlimited PDF exports across plans and added Clerk localhost/live-key guard with troubleshooting notes
- [DONE] Rewrote landing pricing and FAQ limits in natural language (CVs, cover letters, tailoring, bullet rewrites)
- [DONE] Aligned manual Redis rate limiting to final spec (free AI access + admin/user payload shape + hard-cap exhaustion + @upstash/ratelimit cleanup)
- [DONE] Implemented manual Redis rate-limiting system (tokens/features/admin controls + route migrations + edge-case tests)
- [DONE] Hardened AI review JSON parsing with robust extraction, fallback repair pass, safe error messaging, and edge-case tests
- [DONE] Fixed redeem-code configuration detection to support legacy env keys and ignore placeholder values (without exposing code)
- [DONE] Updated legal support contact email to admin@joben.eu in Terms and Privacy pages
- [DONE] Added Terms and Conditions + Privacy Policy pages and integrated mandatory legal consent checkbox before sign-up redirect
- [DONE] Hardened AI review fix actions with direct href fallback navigation for Auto-Fix and Apply this fix
- [DONE] Fixed AI review + builder UX blockers (functional AI upload, Apply-fix navigation, import/export responsiveness guards, dynamic dashboard score label, removed General Optimization option)
- [DONE] Hardened LaTeX export layout for long imported content (wrapping subheadings + text normalization/clamping + multiline bullet splitting)
- [DONE] Removed all public redeem-code hints, removed redeem fallback default, and required private env-configured code
- [DONE] Implemented private redeem flow for instant lifetime Recruiting access (DB migration + API + dashboard UI + Stripe webhook protection + tests)
- [DONE] Diagnosed bullet AI prompt/call path and clarified rate-limit vs Anthropic-call behavior in API/UI messaging
- [DONE] Debugged production Clerk auth issue and hardened custom auth routing defaults in app/middleware/env template
- [DONE] Switched deployment to Vercel (removed VPS/Traefik/self-hosted Supabase from docker-compose; added vercel.json with cron config; updated CI/CD workflow)
- [DONE] DB migration `20260419193000_add_users_stripe_last_event_created.sql` applied to Supabase Cloud (ResumeAIMax / vdgjxejunpfxvnpxyazq)
- [DONE] docker-compose.prod.yml reduced to LaTeX service only
- [DONE] Hardened Stripe webhooks with event-order protection (`stripe_last_event_created`) and added subscription/invoice event sync coverage
- [DONE] Extended `/api/health` with Redis and LaTeX probes plus stricter production readiness conditions
- [DONE] Added automated DB backup service and operational resource limits in `docker-compose.prod.yml`
- [DONE] Added automated `followup-cron` scheduler container with configurable cadence/target URL
- [DONE] Added optional alert webhook support in logger (`ALERT_WEBHOOK_URL`, `ALERT_MIN_LEVEL`)
- [DONE] Added migration `20260419193000_add_users_stripe_last_event_created.sql` and updated runbook/env templates
- [DONE] Secured internal PDF compile flow with LATEX_SERVICE_SECRET between app export route and latex-service (plus prod env wiring)
- [DONE] Changed API rate limiting fallback to fail-closed when Upstash Redis is missing or rate limit checks fail
- [DONE] Fixed resume builder sidebar flex+scroll collapse on Experience tab by locking header/footer and using min-h-0 scroll region
- [DONE] Added FAQ section on homepage (below Pricing) with 8 expandable questions
- [DONE] Upgraded @anthropic-ai/sdk to 0.90.0 and added persistent patch-package fix for SDK tsconfig moduleResolution deprecation
- [DONE] Updated Free pricing copy from "1 Word download" to "1 PDF download"
- [DONE] Removed create-resume onboarding modal so /resumes/new opens directly in builder
- [DONE] Removed "or unlimited" from Recruiting pricing card and re-validated Upstash daily+monthly limit wiring
- [DONE] Migrated Anthropic API runtime model to Haiku (`ANTHROPIC_MODEL` override, Haiku default)
- [DONE] Implemented requested limits: Free bullet rewrites teaser only, Pro daily+monthly caps, Recruiting unlimited/high-volume behavior
- [DONE] Updated pricing copy to match new plan limits (Free/Pro/Recruiting)
- [DONE] Resolved local Internal Server Error by clearing stale dev process on port 3000 and restarting clean Next.js runtime
- [DONE] Pricing card polish: removed monthly credits line from Pro card and fixed check/X icon size consistency on wrapped text
- [DONE] Enforced Upstash API monthly limits on AI endpoints (analyze, tailor, improve-bullet, cover-letter) with plan-aware caps
- [DONE] Hardened GOD MODE resolution via Clerk session email hint so admin keeps unlimited plan capabilities even if DB email is stale
- [DONE] Builder desktop layout fixed with stable column widths and non-squeezing preview pane
- [DONE] Added GOD MODE override for <GOD_MODE_EMAILS> with full plan access
- [DONE] Fix Experience tab visual shrink by stabilizing tab width and scrollbar gutter in builder editor
- [DONE] Centralized plan definitions and enforced per-plan quotas (Free: 3 resumes, 1 export) plus AI gating by plan
- [DONE] Full roadmap closure: phases 0-6 implemented with tests, observability, analytics, and operational documentation
- [DONE] UX polish: better sections spacing in builder and keep Harvard as the only resume template
- [DONE] Phase 3 P0: Deploy workflow quality gates + post-deploy health polling
- [DONE] Phase 3 P0: Clear blocking lint errors to enable CI quality gates
- [DONE] Phase 2 P1: Resume list Analyze action with direct AI review creation flow
- [DONE] Phase 1 P0: Idempotent followup-7d cron flow with retry-safe email event locking
- [DONE] Phase 1 P0: Webhook idempotency (Clerk + Stripe) and email event dedup safeguards
- [DONE] Add branded horizontal scroll for sidebar tab row
- [DONE] Improve PDF parsing for education, projects, skills, and certifications sections
- [DONE] Improve PDF experience parsing into separate jobs and bullet points




