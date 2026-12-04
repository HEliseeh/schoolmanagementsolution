-- Socle multi-etablissements (M12, ENF-12) et journal d'audit (ENF-07).
-- Chaque table metier portera une colonne etablissement_id et une politique RLS
-- basee sur le parametre de session app.etablissement_id.

CREATE TABLE promoteur (
    id          UUID PRIMARY KEY,
    nom         VARCHAR(200) NOT NULL,
    telephone   VARCHAR(30),
    email       VARCHAR(200),
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE etablissement (
    id            UUID PRIMARY KEY,
    promoteur_id  UUID         NOT NULL REFERENCES promoteur (id),
    nom           VARCHAR(200) NOT NULL,
    cycles        VARCHAR(50)  NOT NULL,          -- PRIMAIRE, SECONDAIRE, PRIMAIRE_SECONDAIRE
    adresse       VARCHAR(300),
    telephone     VARCHAR(30),
    logo_url      VARCHAR(500),
    actif         BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE journal_audit (
    id                BIGSERIAL PRIMARY KEY,
    etablissement_id  UUID         NOT NULL REFERENCES etablissement (id),
    auteur_id         VARCHAR(100) NOT NULL,
    action            VARCHAR(100) NOT NULL,
    entite            VARCHAR(100) NOT NULL,
    entite_id         VARCHAR(100),
    ancienne_valeur   JSONB,
    nouvelle_valeur   JSONB,
    motif             TEXT,
    created_at        TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX idx_journal_audit_etab_date ON journal_audit (etablissement_id, created_at);

-- Isolation par etablissement : aucune ligne d'un autre etablissement lisible (CDC 6.4)
ALTER TABLE journal_audit ENABLE ROW LEVEL SECURITY;
CREATE POLICY journal_audit_isolation ON journal_audit
    USING (etablissement_id = current_setting('app.etablissement_id', true)::uuid);
