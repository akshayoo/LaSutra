
CREATE SCHEMA IF NOT EXISTS iam;
CREATE EXTENSION IF NOT EXISTS citext;

CREATE TABLE iam.customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    email CITEXT UNIQUE,
    phone VARCHAR(20) UNIQUE,
    date_of_birth DATE,
    preferred_store TEXT,
    status VARCHAR(25) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'deleted')),
    email_verified_at TIMESTAMPTZ,
    phone_verified_at TIMESTAMPTZ,
    last_login_at TIMESTAMPTZ,
    deleted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (email IS NOT NULL OR phone IS NOT NULL)
);