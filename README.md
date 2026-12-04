# Gestion scolaire — écoles primaires, collèges et lycées du Bénin

Application web (SaaS + PWA) de gestion scolaire, du CI à la Terminale.
Référence : `docs/` — cahier des charges fonctionnel et technique V1 (13 modules métier, 4 modules de support).

## Architecture

```
Navigateur / PWA ──► gateway (Spring Cloud Gateway, :8080) ──► backend (Spring Boot, :8081) ──► PostgreSQL
                          │ vérifie le jeton                     │ droits fins, calculs, PDF,
                          ▼                                      │ tâches JobRunr, audit
                     Keycloak (:8180)                            ▼
                                                     S3 (MinIO), Gotenberg, SMS, WhatsApp, paiement
```

| Dossier     | Contenu |
|-------------|---------|
| `frontend/` | Angular 20 (standalone, signals), PWA, PrimeNG + Tailwind CSS, Dexie (hors ligne) |
| `gateway/`  | Spring Cloud Gateway : point d'entrée unique, vérification JWT, routage |
| `backend/`  | Java 21, Spring Boot 3.5, Spring Modulith, JPA + Flyway, JobRunr, Thymeleaf, springdoc |
| `infra/`    | `docker-compose.yml` : PostgreSQL, Keycloak (realm `school`), MinIO, Gotenberg, Mailpit |
| `docs/`     | Cahier des charges et documentation |

### Modules du serveur (`backend/src/main/java/com/schoolmanagement/`)

| Paquet | Module | Paquet | Module |
|---|---|---|---|
| `inscription` | M1 Inscription et réinscription | `paiements` | M9 Paiements, lien et QR code |
| `eleve` | M2 Fiche élève | `comptabilite` | M10 Entrées et sorties d'argent |
| `importexport` | M3 Import et export | `devoirs` | M11 Devoirs et examens |
| `absences` | M4 Absences | `etablissements` | M12 Multi-établissements |
| `emploidutemps` | M5 Emploi du temps | `cahiertextes` | M13 Cahier de textes et progression |
| `notes` | M6 Notes et bulletins | `documents` | S1 Documents officiels |
| `conduite` | M7 Conduite, sanctions, heures de colle | `examensofficiels` | S2 CEP, BEPC, BAC |
| `messages` | M8 Messages et rapport hebdomadaire | `personnel` | S3 Personnel, rôles, tableau de bord |
| `shared` | Configuration, sécurité, audit | `transverse` | S4 Hors ligne, années, sauvegardes |

Les frontières entre modules sont vérifiées par `ModularityTests` (Spring Modulith).

## Démarrage en local

Prérequis : Java 21, Maven 3.9+, Node 22, Docker.

```bash
# 1. Infrastructure
docker compose -f infra/docker-compose.yml up -d

# 2. Serveur applicatif (Flyway crée le schéma au démarrage)
mvn -pl backend spring-boot:run

# 3. Passerelle
mvn -pl gateway spring-boot:run

# 4. Application web
cd frontend && npm install && npm start
```

| Service | URL | Identifiants (dev) |
|---|---|---|
| Application | http://localhost:4200 | |
| Passerelle API | http://localhost:8080/api | |
| Swagger (backend) | http://localhost:8081/swagger-ui.html | |
| Keycloak admin | http://localhost:8180 | admin / admin |
| Utilisateurs démo | realm `school` | fondateur / fondateur, enseignant / enseignant |
| Tableau JobRunr | http://localhost:8000 | |
| MinIO console | http://localhost:9001 | minioadmin / minioadmin |
| Mailpit | http://localhost:8025 | |

## Tests

```bash
mvn test                       # backend (Testcontainers : Docker requis) + gateway
cd frontend && npm test
```

## Reste à faire après l'initialisation

- Connexion Angular ↔ Keycloak (OIDC + PKCE) et intercepteur de jeton.
- Connexion par téléphone + OTP SMS (extension Keycloak, ENF-05).
- Résolution du tenant (`@TenantId` Hibernate + `SET app.etablissement_id` pour la Row Level Security).
- Limitation des abus sur la passerelle sans Redis (ex. Bucket4j).
- File de synchronisation hors ligne (Dexie → API, clé d'idempotence).
- Génération du client TypeScript depuis l'OpenAPI (openapi-generator).
- Sentry et surveillance de disponibilité.
