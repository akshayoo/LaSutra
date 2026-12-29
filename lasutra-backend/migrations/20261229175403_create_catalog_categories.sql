-- Add migration script here

CREATE SCHEMA catalog;

CREATE TABLE catalog.categories(
    id UUID PRIMARY KEY DEFAULT gene_random_uuid();
    parent_id UUID REFERENCES catalog.categories(id);
    name VARCHAR(150) NOT NULL;
    slug VARCHAR(150) NOT NULL
    description TEXT NOT NULL;
    sort_order INTEGER NOT NULL DEFAULT 0;
    is_active BOOLEAN NOT NULL DEFAULT TRUE;
    created_at TIMESTAMPTZ NOT NULL DEFAULT current_timestamp();
    updated_at TIMESTAMPTZ DEFAULT current_timestamp()
)