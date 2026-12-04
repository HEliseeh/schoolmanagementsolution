# CLAUDE.md

School management SaaS for primary schools, collèges and lycées in Bénin (CI → Terminale, including
complexes that mix primary and secondary). Source of truth: the "Cahier des charges fonctionnel et
technique V1" (CDC, 30 Nov 2026), kept outside the repo. Requirement IDs (`EF-Mx-nn`, `ENF-nn`)
come from it; reference them in code comments, tests and commits.

UI, domain vocabulary and code comments are in **French**. Amounts are in **FCFA**, integers, displayed
with a thousands separator.

## Layout and commands

| Folder | Stack |
|---|---|
| `frontend/` | Angular 20 standalone + signals, PWA (`@angular/service-worker`), PrimeNG 20 (Aura) + Tailwind 4, Dexie for offline |
| `gateway/` | Spring Cloud Gateway (WebFlux): JWT check, coarse role per route, routing `/api/**` → backend |
| `backend/` | Java 21, Spring Boot 3.5, Spring Modulith, JPA + Flyway, PostgreSQL, JobRunr, Thymeleaf → Gotenberg PDF, springdoc |
| `infra/` | `docker-compose.yml`: Postgres 17, Keycloak 26 (realm `school`), MinIO (S3), Gotenberg, Mailpit |

```bash
docker compose -f infra/docker-compose.yml up -d
mvn -pl backend spring-boot:run          # :8081, Swagger at /swagger-ui.html, JobRunr :8000
mvn -pl gateway spring-boot:run          # :8080
cd frontend && npm start                 # :4200
mvn test                                 # backend tests use Testcontainers (Docker required)
mvn -pl backend test -Dtest=ModularityTests   # module boundary check, fast
cd frontend && npx ng build
```

## Backend modules

One top-level package per CDC module under `com.schoolmanagement`, each a Spring Modulith module:

`inscription` M1 · `eleve` M2 · `importexport` M3 · `absences` M4 · `emploidutemps` M5 · `notes` M6 ·
`conduite` M7 · `messages` M8 · `paiements` M9 · `comptabilite` M10 · `devoirs` M11 ·
`etablissements` M12 · `cahiertextes` M13 · `documents` S1 · `examensofficiels` S2 · `personnel` S3 ·
`transverse` S4 · `shared` (config, security, audit; shared module).

- Modules talk through their public API (top-level package) or application events, never through
  another module's sub-packages. `ModularityTests` must stay green.
- One monolith + gateway. No microservices; a separate service only for heavy work (photo reading).
- Schema changes only via Flyway (`backend/src/main/resources/db/migration`), `ddl-auto: validate`.
- Spring Modulith uses the **JDBC** event store and creates its own `event_publication` table; don't
  add it to Flyway.

## Non-negotiable rules

- **Multi-tenancy (M12, ENF-12):** every business table has `etablissement_id`, an Hibernate
  `@TenantId` and a PostgreSQL Row Level Security policy on `current_setting('app.etablissement_id')`.
  Every new table needs an automated isolation test. A promoteur groups up to 20 établissements;
  staff can belong to several, with one role per établissement.
- **Authorization in three layers:** Keycloak (identity, roles, JWT) → gateway (valid token, coarse
  role per route, e.g. `/api/finances/**` = fondateur, comptable) → backend `@PreAuthorize` + business
  rules for each action (ENF-06). Never rely on the frontend menu for security.
- **Roles** (Keycloak realm roles, mapped to `ROLE_<UPPERCASE>`): `fondateur`, `directeur`, `censeur`,
  `surveillant_general`, `secretaire`, `comptable`, `enseignant`. Parents have **no account**: they get
  SMS / WhatsApp / e-mail only and pay through a public link or QR code (`/api/public/**`).
  In primary schools the directeur also does the censeur and surveillant jobs, and one maître
  teaches all subjects of one class.
- **Menu:** identical for all roles; an unauthorized module stays visible, greyed out with a lock.
- **Nothing financial or graded is ever deleted.** Receipts, expenses and sanctions are cancelled with
  a reason, and the cancellation is traced. Validated grades are locked; changes need censeur approval
  and keep old value, new value, author, date, reason (EF-M6-04).
- **Audit log** (`journal_audit`, kept 5 years) for grade changes, receipt/expense cancellation,
  cash closing, sanctions, deletions (ENF-07).
- **Offline (ENF-01):** only four field actions work offline: attendance, grade entry, cash payment,
  photo capture. Each carries a client-generated UUID used as an idempotency key; the server stores a
  repeated send only once. Red banner when offline. Expired token → queue waits for re-login.
- **Photo reading (OCR):** bought as an external vision-AI service, never built in-house. Nothing is
  saved or sent to parents without human validation on a side-by-side review screen. Photo kept as
  evidence.
- **Payments:** through a Bénin aggregator (FedaPay or KKiaPay) for MTN MoMo / Moov Money, confirmed by
  webhook; manual transaction reference as fallback. Receipts numbered continuously.
- **Background work** (reminders, weekly report, SMS, WhatsApp, OCR) runs in JobRunr stored in
  PostgreSQL. **No Redis** (so no Spring Cloud Gateway `RequestRateLimiter`; use an in-memory limiter).
- Primary and secondary use different grading systems (EF-M6-15); a complex uses both in one account.
- Personal data of minors: Bénin Code du numérique (law 2017-20) and APDP requirements (ENF-08).

## Targets (ENF)

Page < 3 s on 3G · class of 80 bulletins < 1 min · Android 8+, 5" screens · common actions ≤ 3 clicks ·
30 min inactivity logout · 3 000 students and 150 staff per établissement · absence SMS < 30 min
after attendance is validated.

## Requirement wording and delivery order

"doit" = mandatory, "peut" = nice to have. Delivery in three lots:
1. **Socle:** M1, M2, M3, M12, S3 (Keycloak + gateway), S4 (offline, backups).
2. **Finances and communication:** M9, M10, M8.
3. **Vie scolaire:** M4, M5, M13, M6, M7, M11, photo entry, weekly report (M8), S1, S2, dashboard.

Out of scope for V1: special student statuses (boursier, etc.), automatic timetable generation,
parent portal/app, payroll (salaries are recorded as expenses in M10).

## Design reference

Screen mock-ups live in the claude.ai canvas **"School Management Solution · Écrans clés"**:
https://claude.ai/artifact/YV9248e7ZWMrs3uw28qA5j (private; read it with the claude-artifacts tools,
screens are `project/<Name>.dc.html`, tokens are `project/ds/sms/tokens.json`). Before building a screen,
read its canvas board and follow it. The canvas wins on layout and wording; the CDC wins on behaviour
and rules.

Boards: Main (login) · Dashboard · DashboardMobile · Notes · FicheEleve · ListeEleves · Inscription ·
ImportExcel · Absences · Appel (phone) · Conduite · EmploiDuTemps · CahierTextes · CahierMobile (phone) ·
Devoirs · Examens · ConseilClasse · Bulletin (A4 print) · PhotoVerif (phone) · Messages · RapportHebdo ·
Paiements · ParamFrais · Encaissement (phone) · PaiementParent · Recu · Tresorerie · MultiEcoles ·
Personnel · Statistiques · Exports · Educmaster · Documents · ExamensOfficiels · Reglages · Assistant ·
Support · Etats (error and empty pages) · Sidebar (component).

Beyond the CDC, the canvas adds: grade export to **Educmaster**, a setup wizard (**Assistant de
démarrage**) and a separate **Statistiques** page. Treat them as in scope.

In code:
- Tokens: `frontend/src/styles/tokens.css` (CSS variables `--sms-*`, light + `.app-dark`, mapped to
  Tailwind utilities such as `bg-surface`, `text-ink-muted`, `text-page-title`, `p-s4`, `rounded-lg`).
  PrimeNG theme: `frontend/src/app/core/theme/sms-preset.ts`. If tokens.json changes, update both.
- Menu: `frontend/src/app/core/navigation/navigation.ts` mirrors the Sidebar board (sections, order,
  labels, SVG icons). Role per entry follows CDC section 2; the canvas only previews 3 roles.
- Font: Outfit, self-hosted via `@fontsource-variable/outfit` (no Google Fonts, the PWA must work offline).

Design rules from the tokens:
- One primary action per zone (`action`, pill-shaped). `accent` is for links, focus and the active
  field, never a button background.
- Cards have no border and no shadow; only modals and bottom sheets use `shadow-modal`.
- `hero` is the only dark block on a screen; `pastel-lime` highlights one thing per screen at most.
- Cycle colours: primary = `peach`, secondary = `lavender`.
- Status pills: dot + word, never colour alone (success / warning / danger / info / neutral).
- Grade colours in grids: ≥ 14 `success`, 8–9.99 `warning`, < 8 `danger`. Grades and amounts use
  tabular figures (`.tabular`), grades with two decimals.
- `ink-faint` is only for placeholders, never for text people must read.
- Phone: every tappable element ≥ 44 px (`touch`), side margins 16 px; desktop margins 44 px,
  content max 1280 px, sidebar 240 px.
- Row heights: 40 px for dense tables (grade grid, class list), 56 px for short lists.

## Stack gotchas

- PrimeNG is pinned to v20 to match Angular 20, and needs `@angular/animations` at the same version.
- Global styles are plain CSS (`src/styles.css`) because Tailwind 4 conflicts with Sass `@import`;
  component styles may still use SCSS.
- Gateway uses the new `spring-cloud-starter-gateway-server-webflux` artifact; its properties live
  under `spring.cloud.gateway.server.webflux.*`.

## Not done yet (after initialization)

Angular ↔ Keycloak (OIDC + PKCE) and token interceptor; `SessionService` is a stub with a fixed
role until then · mobile bottom tab bar (canvas phone boards) · phone + SMS OTP login (Keycloak extension) ·
tenant resolver and `SET app.etablissement_id` per transaction · offline sync queue → API ·
TypeScript client generated from OpenAPI (openapi-generator) · Sentry.
