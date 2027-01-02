
CREATE TABLE sales.order_status_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES sales.orders(id),
    previous_status VARCHAR(25)
        CHECK (previous_status IN (
            'placed',
            'confirmed',
            'processing',
            'shipped',
            'delivered',
            'cancelled'
        )),
    new_status VARCHAR(25) NOT NULL
        CHECK (new_status IN (
            'placed',
            'confirmed',
            'processing',
            'shipped',
            'delivered',
            'cancelled'
        )),
    changed_by UUID REFERENCES iam.employees(id),
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (
        previous_status IS NULL
        OR previous_status <> new_status
    )
);

CREATE INDEX order_status_history_order_idx
ON sales.order_status_history (order_id, created_at DESC);