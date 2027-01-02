CREATE SCHEMA IF NOT EXISTS crm;

CREATE TABLE crm.customer_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES iam.customers(id) ON DELETE CASCADE,
    created_by UUID NOT NULL REFERENCES iam.employees(id),
    note TEXT NOT NULL CHECK (length(trim(note)) > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX customer_notes_customer_idx
ON crm.customer_notes (customer_id, created_at DESC);

CREATE INDEX customer_notes_created_by_idx
ON crm.customer_notes (created_by);