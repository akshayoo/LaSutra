
CREATE TABLE inventory.reservations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    stock_level_id UUID NOT NULL REFERENCES inventory.stock_levels(id),
    customer_id UUID REFERENCES iam.customers(id) ON DELETE SET NULL,
    checkout_reference UUID NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    status VARCHAR(25) NOT NULL DEFAULT 'active'
        CHECK (status IN (
            'active',
            'consumed',
            'released',
            'expired'
        )),
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (expires_at > created_at)
);

CREATE INDEX reservations_stock_level_idx
ON inventory.reservations (stock_level_id);

CREATE INDEX reservations_customer_idx
ON inventory.reservations (customer_id);

CREATE INDEX reservations_active_expiry_idx
ON inventory.reservations (expires_at)
WHERE status = 'active';