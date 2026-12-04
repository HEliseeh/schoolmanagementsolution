-- Base dediee a Keycloak, separee de la base applicative "school".
CREATE USER keycloak WITH PASSWORD 'keycloak';
CREATE DATABASE keycloak OWNER keycloak;
