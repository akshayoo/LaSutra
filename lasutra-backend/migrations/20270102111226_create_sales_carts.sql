CREATE SCHEMA IF NOT EXISTS sales;

CREATE TABLE sales.carts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES iam.customers(id),
    guest_token_hash TEXT UNIQUE,
    currency CHAR(3) NOT NULL DEFAULT 'INR',
    status VARCHAR(25) NOT NULL DEFAULT 'active'
        CHECK (status IN (
            'active',
            'converted',
            'abandoned',
            'expired'
        )),
    expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (
        customer_id IS NOT NULL
        OR guest_token_hash IS NOT NULL
    )
);

CREATE UNIQUE INDEX carts_active_customer_idx
ON sales.carts (customer_id)
WHERE customer_id IS NOT NULL
  AND status = 'active';